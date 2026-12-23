import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Calculator,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Handshake,
  Lightbulb,
  MessageSquare,
  Presentation,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA, type SkillGroup } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

type FilterId = 'all' | SkillGroup['id'];

const GROUP_ICONS = {
  office: FileSpreadsheet,
  accounts: Calculator,
  professional: Users,
};

const SKILL_ICON_MAP: Record<string, typeof FileText> = {
  'MS Word': FileText,
  'MS Excel': FileSpreadsheet,
  PowerPoint: Presentation,
  'Tally (Basic)': Calculator,
  'Basic Accounting': Briefcase,
  Communication: MessageSquare,
  'Problem Solving': Lightbulb,
  Teamwork: Handshake,
  'Time Management': Clock,
};

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    ...PORTFOLIO_DATA.skillGroups.map((g) => ({ id: g.id, label: g.title })),
  ];

  const visibleGroups =
    activeFilter === 'all'
      ? PORTFOLIO_DATA.skillGroups
      : PORTFOLIO_DATA.skillGroups.filter((group) => group.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative border-b border-black/[0.06] dark:border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
              02 / Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              Practical tools, accounting basics &amp; workplace strengths.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
              Core capabilities developed through B.Com (Computer Application) coursework and
              ongoing internship exposure.
            </p>
          </Reveal>

          {/* Interactive Filter Pills */}
          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-1.5"
            >
              {filters.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                      isSelected
                        ? 'text-[#050505]'
                        : 'text-[#525252] dark:text-[#A5A5A5] hover:text-[#0A0A0A] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-xl bg-[#22C55E]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Category Cards Grid */}
        <motion.div
          layout
          className={`mt-10 grid grid-cols-1 gap-5 ${
            visibleGroups.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const GroupIcon = GROUP_ICONS[group.icon];
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 18, rotateX: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, rotateX: -6, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1000 }}
                  className="h-full"
                >
                  <Tilt3D maxTilt={7} glare className="h-full rounded-2xl">
                    <div className="group flex h-full flex-col rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 transition-colors duration-300 hover:border-[#22C55E]/40 hover:shadow-cardLight dark:hover:shadow-emeraldGlow">
                      {/* Group Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div
                          style={{ transform: 'translateZ(22px)' }}
                          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E] transition-colors duration-300 group-hover:bg-[#22C55E] group-hover:text-[#050505]"
                        >
                          <GroupIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141414] px-2.5 py-1 text-[11px] font-semibold text-[#525252] dark:text-[#A5A5A5]">
                          {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                        </span>
                      </div>

                      <h3
                        style={{ transform: 'translateZ(14px)' }}
                        className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white"
                      >
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#737373] dark:text-[#A5A5A5]">{group.subtitle}</p>

                      {/* Interactive Skill Tiles */}
                      <ul className="mt-6 space-y-2.5">
                        {group.skills.map((skill) => {
                          const SkillIcon = SKILL_ICON_MAP[skill.name] ?? CheckCircle2;
                          return (
                            <motion.li
                              key={skill.name}
                              whileHover={{ x: 5 }}
                              transition={{ duration: 0.18, ease: 'easeOut' }}
                              className="flex items-center gap-3.5 rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-[#141414] px-4 py-3 transition-colors duration-200 hover:border-[#22C55E]/45"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/[0.1] text-[#16A34A] dark:text-[#22C55E]">
                                <SkillIcon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="font-display text-sm font-semibold text-[#0A0A0A] dark:text-white">
                                  {skill.name}
                                </p>
                                {skill.note && (
                                  <p className="text-[11px] leading-snug text-[#737373] dark:text-[#A5A5A5]">
                                    {skill.note}
                                  </p>
                                )}
                              </div>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </div>
                  </Tilt3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Additional Skills Listed on Resume */}
        <Reveal
          delay={0.15}
          className="mt-6 flex flex-col gap-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] dark:text-white">
                Additional Resume Skills
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A5A5A5]">
                Supporting strengths also listed on Ashwin&apos;s resume
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_DATA.additionalResumeSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#262626] dark:text-[#E5E5E5] transition-colors hover:border-[#22C55E]/50 hover:text-[#16A34A] dark:hover:text-[#22C55E]"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
