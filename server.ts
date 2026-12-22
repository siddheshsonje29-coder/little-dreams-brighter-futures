import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

interface VolunteerSubmissionPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  interest: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,20}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function isDisallowedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower === '0.0.0.0' ||
    lower === '::1'
  ) {
    return true;
  }

  const ipVersion = net.isIP(lower);
  if (ipVersion === 4) {
    const octets = lower.split('.').map(Number);
    const [a, b] = octets;
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a >= 224) return true;
  } else if (ipVersion === 6) {
    if (
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('fe80') ||
      lower === '::'
    ) {
      return true;
    }
  }

  return false;
}

function getSafeWebhookUrl(): URL | null {
  const raw = process.env.VOLUNTEER_WEBHOOK_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    if (isDisallowedHost(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validateSubmission(body: unknown): {
  data?: VolunteerSubmissionPayload;
  errors?: Record<string, string>;
} {
  if (!body || typeof body !== 'object') {
    return { errors: { form: 'Please provide your volunteer details.' } };
  }

  const record = body as Record<string, unknown>;
  const fullName = cleanText(record.fullName, 120);
  const email = cleanText(record.email, 160);
  const phone = cleanText(record.phone, 30);
  const city = cleanText(record.city, 100);
  const interest = cleanText(record.interest, 120);
  const message = cleanText(record.message, 1500);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (city.length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (interest.length < 2) {
    errors.interest = 'Please choose an area of interest.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: { fullName, email, phone, city, interest, message },
  };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/volunteer', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        status: 'rate_limited',
        message: 'Too many requests from this network. Please wait a few minutes and try again.',
      });
      return;
    }

    const { data, errors } = validateSubmission(req.body);
    if (errors || !data) {
      res.status(400).json({
        status: 'validation_error',
        message: 'Please review the highlighted fields before submitting.',
        errors,
      });
      return;
    }

    const webhookUrl = getSafeWebhookUrl();
    if (!webhookUrl) {
      res.status(503).json({
        status: 'not_configured',
        message:
          'Online submission is not yet connected to a live backend. Your details were validated locally but have not been sent or stored.',
      });
      return;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const upstream = await fetch(webhookUrl.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: 'Little Dreams, Brighter Futures — Project BachpanShala',
          submittedAt: new Date().toISOString(),
          ...data,
        }),
        redirect: 'error',
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!upstream.ok) {
        res.status(502).json({
          status: 'upstream_error',
          message:
            'The configured submission endpoint could not accept your request right now. Please use the email draft option instead.',
        });
        return;
      }

      res.status(200).json({
        status: 'submitted',
        message: 'Thank you for volunteering. Your inquiry has been forwarded to the campaign team.',
      });
    } catch {
      res.status(502).json({
        status: 'upstream_error',
        message:
          'We could not reach the submission service right now. Please use the email draft or copy option below.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.resolve(distDir, 'index.html');

    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtmlPath)) {
        res.sendFile(indexHtmlPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
