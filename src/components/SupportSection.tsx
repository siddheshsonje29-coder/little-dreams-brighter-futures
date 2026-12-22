import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  Check,
  Copy,
  Heart,
  Share2,
} from 'lucide-react';
import { CAMPAIGN_CONFIG } from '../config/campaignConfig';

interface SupportSectionProps {
  onSelectMaterialSponsorship: () => void;
}

export function SupportSection({ onSelectMaterialSponsorship }: SupportSectionProps) {
  const [copied, setCopied] = useState(false);

  const shareText = `${CAMPAIGN_CONFIG.campaignName} (${CAMPAIGN_CONFIG.initiativeName}) by ${CAMPAIGN_CONFIG.organizationName} — Every child deserves a chance to learn.`;

  async function handleCopyLink() {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard fallback when restricted inside iframe contexts.
      const input = document.createElement('textarea');
      input.value = shareUrl;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(input);
      }
    }
  }

  async function handleNativeShare() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: CAMPAIGN_CONFIG.campaignName,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User canceled share dialog or share was unavailable.
      }
    }
    await handleCopyLink();
  }

  const encodedText = encodeURIComponent(shareText);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : CAMPAIGN_CONFIG.officialWebsiteUrl;
  const encodedUrl = encodeURIComponent(currentUrl);

  return (
    <section id="support" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#5AA9E6] mb-3">
            Support the Campaign
          </p>
          <h2
            className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
          >
            Be the Reason a Dream Keeps Growing
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#526273] max-w-[56ch]">
            Every thoughtful action matters—whether you contribute through official foundation
            channels, coordinate study supplies, or introduce the campaign to your circle.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Official Donation Channel */}
          <article className="flex flex-col rounded-[28px] bg-[#163A5F] text-white p-7 sm:p-8 shadow-[0_24px_50px_-28px_rgba(22,58,95,0.45)]">
            <div className="w-12 h-12 rounded-2xl bg-[#F4C95D] text-[#163A5F] flex items-center justify-center mb-6">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>

            <h3 className="text-xl font-semibold tracking-[-0.01em]">
              Donate or Contribute
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-white/85 flex-1">
              Support Project BachpanShala directly through InAmigos Foundation&apos;s official
              website. Payments are never collected on this campaign page.
            </p>

            <a
              href={CAMPAIGN_CONFIG.officialDonationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-[#F4C95D] text-[#163A5F] text-sm font-semibold hover:bg-[#EAB83E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Visit Official Website
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          {/* Card 2: Sponsor Learning Materials */}
          <article className="flex flex-col rounded-[28px] bg-[#FFF9F0] border border-[#163A5F]/10 p-7 sm:p-8">
            <div className="w-12 h-12 rounded-2xl bg-white text-[#163A5F] flex items-center justify-center shadow-sm mb-6">
              <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
            </div>

            <h3 className="text-xl font-semibold text-[#163A5F] tracking-[-0.01em]">
              Sponsor Learning Materials
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#526273] flex-1">
              Help organize notebooks, storybooks, pencils, slates, or school bag drives with your
              college, workplace, or family group.
            </p>

            <button
              type="button"
              onClick={onSelectMaterialSponsorship}
              className="mt-8 inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-[#163A5F] text-white text-sm font-semibold hover:bg-[#0F2944] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F]"
            >
              Coordinate a Material Drive
            </button>
          </article>

          {/* Card 3: Share the Campaign */}
          <article className="flex flex-col rounded-[28px] bg-white border border-[#163A5F]/10 p-7 sm:p-8 shadow-[0_12px_32px_-24px_rgba(22,58,95,0.2)]">
            <div className="w-12 h-12 rounded-2xl bg-[#EAF4FC] text-[#163A5F] flex items-center justify-center mb-6">
              <Share2 className="w-5 h-5" aria-hidden="true" />
            </div>

            <h3 className="text-xl font-semibold text-[#163A5F] tracking-[-0.01em]">
              Share the Campaign
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#526273] flex-1">
              A single message can reach someone ready to teach, mentor, or contribute study
              supplies for children in their community.
            </p>

            <div className="mt-8 space-y-2.5">
              <button
                type="button"
                onClick={handleNativeShare}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[#163A5F]/20 text-[#163A5F] text-sm font-semibold hover:bg-[#EAF4FC]/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2D7A5B]" aria-hidden="true" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copy or Share Link
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 pt-1 text-xs font-medium text-[#526273]">
                <a
                  href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#163A5F] underline underline-offset-4 transition-colors"
                >
                  WhatsApp
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#163A5F] underline underline-offset-4 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </article>
        </div>

        <p className="mt-8 text-xs leading-[1.6] text-[#526273]">
          Official contribution note: Direct donation links route to{' '}
          <a
            href={CAMPAIGN_CONFIG.officialDonationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#163A5F] underline underline-offset-2"
          >
            {CAMPAIGN_CONFIG.officialDonationUrl}
          </a>
          . No card, UPI, or payment gateway transactions occur inside this page.
        </p>
      </div>
    </section>
  );
}
