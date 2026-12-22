import { useEffect, useRef, useState } from 'react';
import {
  BookMarked,
  Check,
  GraduationCap,
  HeartHandshake,
  RotateCcw,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import {
  CAMPAIGN_CONFIG,
  IMPACT_PILLARS,
  type SampleGoalValues,
} from '../config/campaignConfig';

const STORAGE_KEY = 'bachpansala_sample_goal_v1';

const PILLAR_ICONS = {
  materials: BookMarked,
  teaching: GraduationCap,
  mentorship: HeartHandshake,
  community: Users,
} as const;

function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

function loadSavedGoal(): SampleGoalValues {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return CAMPAIGN_CONFIG.defaultSampleGoal;
    const parsed = JSON.parse(raw) as Partial<SampleGoalValues>;
    if (
      typeof parsed.targetAmount === 'number' &&
      parsed.targetAmount > 0 &&
      typeof parsed.currentAmount === 'number' &&
      parsed.currentAmount >= 0 &&
      typeof parsed.targetKits === 'number' &&
      parsed.targetKits > 0 &&
      typeof parsed.currentKits === 'number' &&
      parsed.currentKits >= 0
    ) {
      return {
        targetAmount: parsed.targetAmount,
        currentAmount: parsed.currentAmount,
        targetKits: parsed.targetKits,
        currentKits: parsed.currentKits,
        goalLabel:
          typeof parsed.goalLabel === 'string' && parsed.goalLabel.trim()
            ? parsed.goalLabel.trim().slice(0, 80)
            : CAMPAIGN_CONFIG.defaultSampleGoal.goalLabel,
      };
    }
  } catch {
    // Fall back to default placeholders when localStorage is unavailable.
  }
  return CAMPAIGN_CONFIG.defaultSampleGoal;
}

export function ImpactSection() {
  const [goal, setGoal] = useState<SampleGoalValues>(() => CAMPAIGN_CONFIG.defaultSampleGoal);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<SampleGoalValues>(() => CAMPAIGN_CONFIG.defaultSampleGoal);
  const [barVisible, setBarVisible] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loaded = loadSavedGoal();
    setGoal(loaded);
    setDraft(loaded);
  }, []);

  useEffect(() => {
    const node = progressRef.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      setBarVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const amountRatio = Math.min(1, Math.max(0, goal.currentAmount / Math.max(1, goal.targetAmount)));
  const percentDisplay = Math.round(amountRatio * 100);
  const kitRatio = Math.min(1, Math.max(0, goal.currentKits / Math.max(1, goal.targetKits)));
  const kitPercent = Math.round(kitRatio * 100);

  function handleSaveDraft(event: React.FormEvent) {
    event.preventDefault();
    const sanitized: SampleGoalValues = {
      targetAmount: Math.max(1, Number(draft.targetAmount) || 1),
      currentAmount: Math.max(0, Number(draft.currentAmount) || 0),
      targetKits: Math.max(1, Number(draft.targetKits) || 1),
      currentKits: Math.max(0, Number(draft.currentKits) || 0),
      goalLabel: draft.goalLabel.trim() || CAMPAIGN_CONFIG.defaultSampleGoal.goalLabel,
    };

    setGoal(sanitized);
    setDraft(sanitized);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
    } catch {
      // Ignore storage errors silently in restricted browsing modes.
    }
  }

  function handleResetDefaults() {
    setGoal(CAMPAIGN_CONFIG.defaultSampleGoal);
    setDraft(CAMPAIGN_CONFIG.defaultSampleGoal);
    setEditing(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <section id="impact" className="bg-[#FFF9F0] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#2D7A5B] mb-3">
              Campaign Impact Focus
            </p>
            <h2
              className="font-bold text-[#163A5F] tracking-[-0.02em] leading-[1.18]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Every Contribution Creates Possibility
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#526273] max-w-[46ch]">
              Our campaign focuses on practical, human-centered areas where steady support helps
              learning take root in everyday life.
            </p>
            <p className="mt-5 text-[13px] leading-[1.6] text-[#526273]">
              Transparency note: No verified beneficiary counts or live donation totals are shown on
              this page. Planning goals below use clearly marked sample placeholders until official
              figures are published.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {IMPACT_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              return (
                <div
                  key={pillar.id}
                  className="rounded-[24px] bg-white border border-[#163A5F]/10 p-6 shadow-[0_10px_28px_-24px_rgba(22,58,95,0.2)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF5F0] text-[#2D7A5B] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#163A5F]">{pillar.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#526273]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editable Sample Campaign Goal Card */}
        <div
          ref={progressRef}
          className="mt-12 rounded-[28px] bg-white border border-[#163A5F]/10 p-6 sm:p-9 shadow-[0_18px_45px_-28px_rgba(22,58,95,0.22)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#2D7A5B] tracking-wide">
                {goal.goalLabel}
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-[#163A5F]">
                Sample Campaign Milestone Tracker
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D7A5B]">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Placeholder updated
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setDraft(goal);
                  setEditing((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full border border-[#163A5F]/20 text-xs font-semibold text-[#163A5F] hover:bg-[#FFF9F0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A5F]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                {editing ? 'Close editor' : 'Edit sample target'}
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sample Funding Goal */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <div>
                  <span className="text-2xl sm:text-[28px] font-bold text-[#163A5F] tabular-nums">
                    {formatINR(goal.currentAmount)}
                  </span>
                  <span className="ml-2 text-sm text-[#526273]">
                    of {formatINR(goal.targetAmount)} sample target
                  </span>
                </div>
                <span className="text-sm font-semibold text-[#2D7A5B] tabular-nums">
                  {percentDisplay}%
                </span>
              </div>

              <div
                className="h-3.5 w-full rounded-full bg-[#EAF5F0] overflow-hidden"
                role="progressbar"
                aria-valuenow={percentDisplay}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Sample funding target progress (placeholder values)"
              >
                <div
                  className="h-full w-full rounded-full bg-[#2D7A5B] origin-left transition-transform duration-700 ease-out"
                  style={{
                    transform: `scaleX(${barVisible ? amountRatio : 0})`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-[#526273]">
                Illustrative placeholder amount for planning preview only — not actual funds raised.
              </p>
            </div>

            {/* Sample Learning Kit Goal */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <div>
                  <span className="text-2xl sm:text-[28px] font-bold text-[#163A5F] tabular-nums">
                    {goal.currentKits.toLocaleString('en-IN')}
                  </span>
                  <span className="ml-2 text-sm text-[#526273]">
                    of {goal.targetKits.toLocaleString('en-IN')} sample kit goal
                  </span>
                </div>
                <span className="text-sm font-semibold text-[#163A5F] tabular-nums">
                  {kitPercent}%
                </span>
              </div>

              <div
                className="h-3.5 w-full rounded-full bg-[#EAF4FC] overflow-hidden"
                role="progressbar"
                aria-valuenow={kitPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Sample learning kit goal progress (placeholder values)"
              >
                <div
                  className="h-full w-full rounded-full bg-[#5AA9E6] origin-left transition-transform duration-700 ease-out"
                  style={{
                    transform: `scaleX(${barVisible ? kitRatio : 0})`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-[#526273]">
                Editable sample unit target representing notebooks, pencils, and study supplies.
              </p>
            </div>
          </div>

          {/* Inline Placeholder Editor */}
          {editing && (
            <form
              onSubmit={handleSaveDraft}
              className="mt-8 pt-7 border-t border-[#163A5F]/10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Sample Raised (INR)</span>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={draft.currentAmount}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, currentAmount: Number(e.target.value) }))
                    }
                    className="h-11 rounded-xl border border-[#163A5F]/20 px-3.5 text-[#1A2B3C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Sample Target (INR)</span>
                  <input
                    type="number"
                    min={1}
                    step={1000}
                    value={draft.targetAmount}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, targetAmount: Number(e.target.value) }))
                    }
                    className="h-11 rounded-xl border border-[#163A5F]/20 px-3.5 text-[#1A2B3C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Sample Kits Planned</span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={draft.currentKits}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, currentKits: Number(e.target.value) }))
                    }
                    className="h-11 rounded-xl border border-[#163A5F]/20 px-3.5 text-[#1A2B3C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-[#163A5F]">Sample Kit Target</span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={draft.targetKits}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, targetKits: Number(e.target.value) }))
                    }
                    className="h-11 rounded-xl border border-[#163A5F]/20 px-3.5 text-[#1A2B3C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                  />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <label className="flex flex-col gap-1.5 text-sm flex-1 max-w-md">
                  <span className="font-medium text-[#163A5F]">Label</span>
                  <input
                    type="text"
                    maxLength={80}
                    value={draft.goalLabel}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, goalLabel: e.target.value }))
                    }
                    className="h-11 rounded-xl border border-[#163A5F]/20 px-3.5 text-[#1A2B3C] focus:outline-none focus:ring-2 focus:ring-[#5AA9E6]"
                  />
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full text-sm font-medium text-[#526273] hover:text-[#163A5F] hover:bg-[#FFF9F0] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[42px] px-6 rounded-full bg-[#163A5F] text-white text-sm font-semibold hover:bg-[#0F2944] transition-colors"
                  >
                    Save placeholder
                  </button>
                </div>
              </div>
              <p className="text-xs text-[#526273]">
                Saved only in your browser for campaign planning preview. To update defaults for all
                visitors, edit <code className="text-[#163A5F]">src/config/campaignConfig.ts</code>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
