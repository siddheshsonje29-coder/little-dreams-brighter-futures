import { Quote } from 'lucide-react';
import { CAMPAIGN_CONFIG } from '../config/campaignConfig';
import { SafeImage } from './SafeImage';

export function StorySection() {
  return (
    <section id="campaign" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Photograph Side */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] rounded-[28px] overflow-hidden bg-[#FFF9F0] shadow-[0_24px_50px_-28px_rgba(22,58,95,0.25)]">
              <SafeImage
                src={CAMPAIGN_CONFIG.images.storyAsha}
                alt="Illustrative portrait of a young Indian girl writing carefully in a lined notebook beside a sunlit window"
                fallbackLabel="Illustrative story visual"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
            <p className="mt-3 text-xs text-[#526273]">
              Illustrative image — not a photograph of an actual beneficiary.
            </p>
          </div>

          {/* Narrative Side */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-wide text-[#5AA9E6] mb-3">
              Our Campaign Story
            </p>
            <h2
              className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18] max-w-[20ch]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Every Dream Begins With an Opportunity
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-[#526273] max-w-[62ch]">
              <p>
                Across communities, millions of bright, curious children carry big questions about
                the world. Yet without notebooks, quiet study guidance, or someone who believes in
                their potential, early talent often stalls before it has the chance to grow.
              </p>
              <p>
                Through <span className="font-medium text-[#163A5F]">Project BachpanShala</span>,
                InAmigos Foundation works to make welcoming learning environments possible—bringing
                together essential study supplies, patient mentorship, and community care so
                children can walk into every lesson with confidence.
              </p>
            </div>

            {/* Clearly Labeled Fictional Illustrative Story */}
            <figure className="mt-9 rounded-[24px] bg-[#FFF9F0] border border-[#163A5F]/10 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <p className="text-xs font-medium text-[#526273]">
                  Illustrative Story · Fictional Narrative (Not a Real Beneficiary Testimonial)
                </p>
                <Quote className="w-5 h-5 text-[#F4C95D] shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#1A2B3C]">
                “Imagine nine-year-old Asha, who finishes helping her family in the afternoon and
                runs to sit beneath a neem tree with a borrowed pencil. On the first page of a new
                notebook, she carefully writes the letters her volunteer mentor showed her the day
                before. When asked what she hopes to become, she smiles and answers without
                hesitation: a teacher—so that no younger child on her lane has to wonder whether
                learning is meant for them.”
              </blockquote>

              <figcaption className="mt-5 pt-4 border-t border-[#163A5F]/10 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <span className="font-semibold text-[#163A5F]">Asha</span>
                <span aria-hidden="true" className="text-[#5AA9E6]">·</span>
                <span className="text-[#526273]">Composite fictional character illustrating campaign purpose</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
