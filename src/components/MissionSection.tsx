import { BookOpen, Compass, Sparkles } from 'lucide-react';

const MISSION_CARDS = [
  {
    index: '01',
    title: 'Learning Resources',
    description:
      'Help children access books, notebooks, pencils, slates, and essential study materials so curiosity is never held back by empty desks.',
    icon: BookOpen,
    accentBar: 'bg-[#5AA9E6]',
    iconWrap: 'bg-[#EAF4FC] text-[#163A5F]',
  },
  {
    index: '02',
    title: 'Mentorship & Guidance',
    description:
      'Encourage children through supportive learning sessions, patient reading practice, and caring mentoring that builds trust and consistency.',
    icon: Compass,
    accentBar: 'bg-[#F4C95D]',
    iconWrap: 'bg-[#FDF3E2] text-[#163A5F]',
  },
  {
    index: '03',
    title: 'Brighter Opportunities',
    description:
      'Help children build confidence, foundational knowledge, and lasting aspirations for their education and future pathways.',
    icon: Sparkles,
    accentBar: 'bg-[#2D7A5B]',
    iconWrap: 'bg-[#EAF5F0] text-[#2D7A5B]',
  },
] as const;

export function MissionSection() {
  return (
    <section id="mission" className="bg-white pb-20 sm:pb-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-16 border-t border-[#163A5F]/10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#5AA9E6] mb-3">
            Our Mission
          </p>
          <h2
            className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
          >
            Education Is More Than a Classroom
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#526273] max-w-[58ch]">
            Meaningful learning happens when children have tools in their hands, encouragement at
            their side, and room to imagine what comes next.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MISSION_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.index}
                className="group relative flex flex-col rounded-[24px] bg-white border border-[#163A5F]/10 p-7 sm:p-8 shadow-[0_12px_32px_-24px_rgba(22,58,95,0.2)] hover:-translate-y-1 hover:shadow-[0_22px_40px_-24px_rgba(22,58,95,0.25)] transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.iconWrap}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-[#526273] tabular-nums">
                    {card.index}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#163A5F] tracking-[-0.01em]">
                  {card.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#526273] flex-1">
                  {card.description}
                </p>

                <div
                  className={`mt-7 h-1 w-12 rounded-full ${card.accentBar} transition-transform duration-200 origin-left group-hover:scale-x-125`}
                  aria-hidden="true"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
