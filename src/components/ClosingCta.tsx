import { ArrowRight } from 'lucide-react';

export function ClosingCta() {
  return (
    <section className="relative bg-[#163A5F] text-white py-20 sm:py-28 overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 22%, rgba(90, 169, 230, 0.22), transparent 48%), radial-gradient(circle at 18% 85%, rgba(244, 201, 93, 0.14), transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[920px] mx-auto px-5 sm:px-8 text-center">
        <p className="text-[13px] font-semibold tracking-wide text-[#F4C95D] mb-4">
          Project BachpanShala · InAmigos Foundation
        </p>

        <h2
          className="font-bold text-white tracking-[-0.025em] leading-[1.15] mx-auto max-w-[18ch]"
          style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)', textWrap: 'balance' }}
        >
          Let&apos;s Turn Little Dreams Into Big Possibilities.
        </h2>

        <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.7] text-white/85 max-w-[48ch] mx-auto">
          One book. One mentor. One opportunity. Together, we can make learning possible for more
          children.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#support"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3 rounded-full bg-[#F4C95D] text-[#163A5F] text-[15px] font-semibold hover:bg-[#EAB83E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Support BachpanShala
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#volunteer"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-8 py-3 rounded-full border border-white/35 text-white text-[15px] font-semibold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Join Our Volunteer Community
          </a>
        </div>
      </div>
    </section>
  );
}
