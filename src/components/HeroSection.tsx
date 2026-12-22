import { ArrowRight, SunMedium } from 'lucide-react';
import { CAMPAIGN_CONFIG } from '../config/campaignConfig';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#FFF9F0] via-[#FFF9F0] to-white overflow-x-clip pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Narrative Column */}
          <div className="lg:col-span-5 flex flex-col justify-center animate-gentle-rise">
            <p className="text-[13px] font-medium tracking-wide text-[#163A5F]/80 mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{CAMPAIGN_CONFIG.initiativeName}</span>
              <span aria-hidden="true" className="text-[#5AA9E6]">·</span>
              <span>{CAMPAIGN_CONFIG.campaignName}</span>
            </p>

            <h1
              className="font-bold text-[#163A5F] tracking-[-0.025em] leading-[1.1] max-w-[14ch]"
              style={{
                fontSize: 'clamp(2.35rem, 4.3vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Every Child Deserves a Chance to Learn.
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.7] text-[#526273] max-w-[50ch]">
              Some dreams begin with a book, a caring mentor, or a classroom full of possibilities.
              Together, we can help children build a brighter future through education.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 animate-gentle-rise-delay-1">
              <a
                href="#support"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full bg-[#163A5F] text-white text-[15px] font-semibold hover:bg-[#0F2944] transition-all duration-150 shadow-[0_14px_28px_-14px_rgba(22,58,95,0.6)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5AA9E6]"
              >
                Support the Campaign
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#volunteer"
                className="inline-flex items-center justify-center min-h-[50px] px-7 py-3 rounded-full bg-white text-[#163A5F] border border-[#163A5F]/20 text-[15px] font-semibold hover:border-[#163A5F]/45 hover:bg-[#EAF4FC]/40 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F]"
              >
                Become a Volunteer
              </a>
            </div>
          </div>

          {/* Visual Anchor Column */}
          <div className="lg:col-span-7 flex flex-col animate-gentle-rise-delay-2">
            <div className="relative flex-1 min-h-[290px] sm:min-h-[380px] lg:min-h-[450px] rounded-[28px] overflow-hidden shadow-[0_28px_60px_-28px_rgba(22,58,95,0.28)] bg-[#FDF3E2]">
              <SafeImage
                src={CAMPAIGN_CONFIG.images.hero}
                alt="A young Indian volunteer teacher guiding smiling children with storybooks on a woven mat in a sunlit courtyard"
                loading="eager"
                fallbackLabel="Little Dreams, Brighter Futures — Project BachpanShala"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F2944]/40 via-[#0F2944]/10 to-transparent"
                aria-hidden="true"
              />
              {/* Requested Floating Badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_14px_30px_-14px_rgba(15,41,68,0.3)] flex items-center gap-3 max-w-[calc(100%-2rem)]">
                <div className="w-9 h-9 rounded-xl bg-[#F4C95D]/30 flex items-center justify-center shrink-0">
                  <SunMedium className="w-5 h-5 text-[#163A5F]" aria-hidden="true" />
                </div>
                <p className="text-[13px] sm:text-sm font-semibold text-[#163A5F] leading-snug">
                  Small Acts. Brighter Futures.
                </p>
              </div>
            </div>
            <p className="mt-3 text-right text-xs text-[#526273]">
              Illustrative campaign image for Project BachpanShala.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
