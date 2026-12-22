import { useEffect } from 'react';
import { ArrowUpRight, Globe, Mail, Phone, X } from 'lucide-react';
import { CAMPAIGN_CONFIG } from '../config/campaignConfig';
import { BrandMark } from './BrandMark';

interface FooterProps {
  privacyOpen: boolean;
  onOpenPrivacy: () => void;
  onClosePrivacy: () => void;
}

export function Footer({ privacyOpen, onOpenPrivacy, onClosePrivacy }: FooterProps) {
  const year = new Date().getFullYear();

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClosePrivacy();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen, onClosePrivacy]);

  return (
    <footer id="contact" className="bg-[#0F2944] text-white/85 pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-flex flex-col items-start gap-3 text-white font-semibold text-lg tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4C95D] rounded-2xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <BrandMark variant="footer" />
              <span>{CAMPAIGN_CONFIG.organizationName}</span>
            </a>

            <div className="space-y-1">
              <p className="text-[15px] font-semibold text-[#F4C95D]">
                {CAMPAIGN_CONFIG.campaignName}
              </p>
              <p className="text-sm text-white/75">
                {CAMPAIGN_CONFIG.initiativeName} · {CAMPAIGN_CONFIG.tagline}
              </p>
            </div>

            <p className="text-xs leading-[1.65] text-white/60 max-w-sm">
              Photographs, character stories, and milestone numbers on this campaign page are
              illustrative placeholders unless explicitly verified on the foundation&apos;s official
              website.
            </p>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3.5 text-sm">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Official Contact
            </h3>
            <a
              href={CAMPAIGN_CONFIG.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4 text-[#5AA9E6] shrink-0" aria-hidden="true" />
              <span>inamigosfoundation.org.in</span>
            </a>
            <a
              href={`mailto:${CAMPAIGN_CONFIG.contactEmail}`}
              className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#5AA9E6] shrink-0" aria-hidden="true" />
              <span>{CAMPAIGN_CONFIG.contactEmail}</span>
            </a>
            <a
              href={CAMPAIGN_CONFIG.contactPhoneHref}
              className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#5AA9E6] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{CAMPAIGN_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>

          {/* Social & Quick Links */}
          <div className="md:col-span-3 space-y-3.5 text-sm">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-2.5">
              {CAMPAIGN_CONFIG.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/50" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {year} {CAMPAIGN_CONFIG.organizationName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <a href="#home" className="hover:text-white transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </div>

      {/* Privacy Policy Dialog */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2944]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          onClick={onClosePrivacy}
        >
          <div
            className="w-full max-w-lg rounded-[24px] bg-white text-[#1A2B3C] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="text-xl font-semibold text-[#163A5F]">Privacy Policy Summary</h3>
              <button
                type="button"
                onClick={onClosePrivacy}
                aria-label="Close privacy policy"
                className="w-9 h-9 rounded-full hover:bg-[#FFF9F0] flex items-center justify-center text-[#163A5F]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-[1.7] text-[#526273]">
              <p>
                This campaign page does not collect payment card details or process financial
                donations directly. All donation links lead to {CAMPAIGN_CONFIG.organizationName}
                &apos;s official website.
              </p>
              <p>
                Any edits you make to the sample planning milestone tracker are stored locally in
                your own browser only and are never uploaded to a server.
              </p>
              <p>
                Volunteer form entries are validated before submission. When a backend webhook is
                not configured, nothing is transmitted or stored—you remain in control of whether to
                email or copy your inquiry.
              </p>
              <p>
                For the foundation&apos;s full official privacy notice, visit{' '}
                <a
                  href={CAMPAIGN_CONFIG.officialPrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#163A5F] font-medium underline underline-offset-2"
                >
                  inamigosfoundation.org.in
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClosePrivacy}
                className="min-h-[42px] px-6 rounded-full bg-[#163A5F] text-white text-sm font-semibold hover:bg-[#0F2944] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
