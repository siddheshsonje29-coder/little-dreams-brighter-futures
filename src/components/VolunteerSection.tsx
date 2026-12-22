import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CAMPAIGN_CONFIG,
  VOLUNTEER_INTEREST_OPTIONS,
} from '../config/campaignConfig';

interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  interest: string;
  message: string;
}

interface VolunteerSectionProps {
  selectedInterestOverride: string | null;
  onOverrideApplied: () => void;
}

type SubmissionState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'submitted'; message: string }
  | { kind: 'unconfigured'; message: string }
  | { kind: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,20}$/;

const VOLUNTEER_WAYS = [
  'Teaching & reading practice with small learning groups',
  'Mentoring children to build confidence and curiosity',
  'Sharing creative, language, or life-skill sessions',
  'Helping organize study materials and awareness outreach',
] as const;

export function VolunteerSection({
  selectedInterestOverride,
  onOverrideApplied,
}: VolunteerSectionProps) {
  const [form, setForm] = useState<VolunteerFormData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    interest: VOLUNTEER_INTEREST_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof VolunteerFormData, string>>>({});
  const [state, setState] = useState<SubmissionState>({ kind: 'idle' });
  const [copiedDetails, setCopiedDetails] = useState(false);

  useEffect(() => {
    if (!selectedInterestOverride) return;
    setForm((prev) => ({
      ...prev,
      interest: selectedInterestOverride,
    }));
    onOverrideApplied();
  }, [selectedInterestOverride, onOverrideApplied]);

  function updateField<K extends keyof VolunteerFormData>(key: K, value: VolunteerFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (state.kind !== 'idle' && state.kind !== 'submitting') {
      setState({ kind: 'idle' });
    }
  }

  function validate(): boolean {
    const next: Partial<Record<keyof VolunteerFormData, string>> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!PHONE_PATTERN.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Please enter your city.';
    }
    if (!form.interest.trim()) {
      next.interest = 'Please choose an area of interest.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildSummaryText(): string {
    return [
      `Campaign Inquiry: ${CAMPAIGN_CONFIG.campaignName} (${CAMPAIGN_CONFIG.initiativeName})`,
      `Full Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Area of Interest: ${form.interest}`,
      '',
      `Message:`,
      form.message.trim(),
    ].join('\n');
  }

  function buildMailtoHref(): string {
    const subject = encodeURIComponent(
      `Volunteer Inquiry — ${CAMPAIGN_CONFIG.initiativeName} (${form.interest})`
    );
    const body = encodeURIComponent(buildSummaryText());
    return `mailto:${CAMPAIGN_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  }

  async function handleCopyDetails() {
    const text = buildSummaryText();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDetails(true);
      window.setTimeout(() => setCopiedDetails(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedDetails(true);
        window.setTimeout(() => setCopiedDetails(false), 2600);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate()) return;

    setState({ kind: 'submitting' });

    try {
      const response = await fetch('/api/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          interest: form.interest,
          message: form.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        status?: string;
        message?: string;
        errors?: Partial<Record<keyof VolunteerFormData, string>>;
      } | null;

      if (response.ok && payload?.status === 'submitted') {
        setState({
          kind: 'submitted',
          message:
            payload.message ||
            'Your volunteer inquiry has been forwarded to the campaign team.',
        });
        setForm({
          fullName: '',
          email: '',
          phone: '',
          city: '',
          interest: VOLUNTEER_INTEREST_OPTIONS[0],
          message: '',
        });
        return;
      }

      if (response.status === 400 && payload?.errors) {
        setErrors(payload.errors);
        setState({ kind: 'idle' });
        return;
      }

      if (response.status === 503 || payload?.status === 'not_configured') {
        setState({
          kind: 'unconfigured',
          message:
            payload?.message ||
            'Online submission is not yet connected to a live backend. Your details were validated locally but were not sent or stored.',
        });
        return;
      }

      setState({
        kind: 'error',
        message:
          payload?.message ||
          'We could not submit your form online right now. Please use the email draft or copy option below.',
      });
    } catch {
      setState({
        kind: 'unconfigured',
        message:
          'Online submission could not reach the backend service right now. Your details were validated locally but have not been sent or stored.',
      });
    }
  }

  return (
    <section id="volunteer" className="bg-[#FFF9F0] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#5AA9E6] mb-3">
              Volunteer & Join Us
            </p>
            <h2
              className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Your Time Can Change a Child&apos;s Tomorrow
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#526273] max-w-[46ch]">
              You do not need to be a formal educator to make a meaningful difference. Consistent
              kindness, patience, and shared skills help children grow with confidence.
            </p>

            <ul className="mt-7 space-y-3 text-[15px] text-[#1A2B3C]">
              {VOLUNTEER_WAYS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F4C95D] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-[1.6]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 pt-7 border-t border-[#163A5F]/10 space-y-3 text-sm">
              <p className="font-semibold text-[#163A5F]">Prefer to reach out directly?</p>
              <a
                href={`mailto:${CAMPAIGN_CONFIG.contactEmail}`}
                className="flex items-center gap-2.5 text-[#526273] hover:text-[#163A5F] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#5AA9E6] shrink-0" aria-hidden="true" />
                <span>{CAMPAIGN_CONFIG.contactEmail}</span>
              </a>
              <a
                href={CAMPAIGN_CONFIG.contactPhoneHref}
                className="flex items-center gap-2.5 text-[#526273] hover:text-[#163A5F] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5AA9E6] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CAMPAIGN_CONFIG.contactPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[28px] bg-white border border-[#163A5F]/10 p-6 sm:p-9 shadow-[0_22px_52px_-30px_rgba(22,58,95,0.22)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Full Name *</span>
                  <input
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`h-11 rounded-xl border px-3.5 text-[#1A2B3C] placeholder:text-[#526273]/60 focus:outline-none focus:ring-2 focus:ring-[#5AA9E6] ${
                      errors.fullName ? 'border-[#B42318]' : 'border-[#163A5F]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <span className="text-xs text-[#B42318]">{errors.fullName}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Email Address *</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`h-11 rounded-xl border px-3.5 text-[#1A2B3C] placeholder:text-[#526273]/60 focus:outline-none focus:ring-2 focus:ring-[#5AA9E6] ${
                      errors.email ? 'border-[#B42318]' : 'border-[#163A5F]/20'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-xs text-[#B42318]">{errors.email}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Phone Number *</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`h-11 rounded-xl border px-3.5 text-[#1A2B3C] placeholder:text-[#526273]/60 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5AA9E6] ${
                      errors.phone ? 'border-[#B42318]' : 'border-[#163A5F]/20'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-xs text-[#B42318]">{errors.phone}</span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">City *</span>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    required
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Pune"
                    aria-invalid={Boolean(errors.city)}
                    className={`h-11 rounded-xl border px-3.5 text-[#1A2B3C] placeholder:text-[#526273]/60 focus:outline-none focus:ring-2 focus:ring-[#5AA9E6] ${
                      errors.city ? 'border-[#B42318]' : 'border-[#163A5F]/20'
                    }`}
                  />
                  {errors.city && (
                    <span className="text-xs text-[#B42318]">{errors.city}</span>
                  )}
                </label>
              </div>

              <label className="mt-5 flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[#163A5F]">Area of Interest *</span>
                <select
                  name="interest"
                  value={form.interest}
                  onChange={(e) => updateField('interest', e.target.value)}
                  className="h-11 rounded-xl border border-[#163A5F]/20 bg-white px-3.5 text-[#1A2B3C] focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                >
                  {VOLUNTEER_INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-5 flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[#163A5F]">Message *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell us how you would like to contribute your time, skills, or support..."
                  aria-invalid={Boolean(errors.message)}
                  className={`rounded-xl border px-3.5 py-2.5 text-[#1A2B3C] placeholder:text-[#526273]/60 resize-y focus:outline-none focus:ring-2 focus:ring-[#5AA9E6] ${
                    errors.message ? 'border-[#B42318]' : 'border-[#163A5F]/20'
                  }`}
                />
                {errors.message && (
                  <span className="text-xs text-[#B42318]">{errors.message}</span>
                )}
              </label>

              <button
                type="submit"
                disabled={state.kind === 'submitting'}
                className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-8 py-3 rounded-full bg-[#163A5F] text-white text-[15px] font-semibold hover:bg-[#0F2944] disabled:opacity-65 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5AA9E6]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {state.kind === 'submitting' ? 'Checking submission service…' : 'Join as Volunteer'}
              </button>

              {/* Honest Submission States */}
              {state.kind === 'submitted' && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl bg-[#EAF5F0] border border-[#2D7A5B]/20 p-4 flex items-start gap-3 text-sm text-[#1A2B3C]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#2D7A5B] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{state.message}</p>
                </div>
              )}

              {(state.kind === 'unconfigured' || state.kind === 'error') && (
                <div
                  role="alert"
                  className="mt-6 rounded-2xl bg-[#FFF9F0] border border-[#F4C95D] p-5 text-sm text-[#1A2B3C]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#163A5F] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-2">
                      <p className="font-semibold text-[#163A5F]">
                        Form Not Sent — Backend Not Configured
                      </p>
                      <p className="text-[#526273] leading-relaxed">{state.message}</p>
                      <p className="text-[#526273] leading-relaxed">
                        You can send these exact details directly to{' '}
                        <span className="font-medium text-[#163A5F]">
                          {CAMPAIGN_CONFIG.contactEmail}
                        </span>{' '}
                        using the options below.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-full bg-[#163A5F] text-white text-xs font-semibold hover:bg-[#0F2944] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-full bg-white border border-[#163A5F]/20 text-[#163A5F] text-xs font-semibold hover:bg-[#EAF4FC]/40 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedDetails ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2D7A5B]" aria-hidden="true" />
                          Details copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Details
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
