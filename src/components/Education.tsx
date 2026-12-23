import { BookOpen, Calendar, CheckCircle2, GraduationCap, Landmark } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function Education() {
  const { primary, previous } = PORTFOLIO_DATA.education;

  return (
    <section
      id="education"
      className="relative border-b border-black/[0.06] dark:border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
            05 / Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            Academic foundation.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
            Focused on commerce fundamentals and computer applications with consistent full-time
            progression.
          </p>
        </Reveal>

        {/* Primary Degree Card */}
        <Reveal delay={0.08} className="mt-10">
          <Tilt3D maxTilt={4} glare hoverScale={1.008} className="rounded-3xl">
            <article className="relative overflow-hidden rounded-3xl border border-[#22C55E]/30 bg-[#FAFAFA] dark:bg-[#111111] p-6 transition-colors duration-300 hover:border-[#22C55E]/55 hover:shadow-cardLight dark:hover:shadow-emeraldGlow sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#22C55E]/[0.07] blur-[80px]"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#22C55E]/30 bg-[#22C55E]/15 text-[#16A34A] dark:text-[#22C55E]">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#15803D] dark:text-[#22C55E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                      {primary.status}
                    </span>
                    <span className="rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3 py-1 text-[11px] font-medium text-[#525252] dark:text-[#A5A5A5]">
                      {primary.courseType}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white sm:text-3xl">
                    {primary.degree}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-sm text-[#404040] dark:text-[#D4D4D4]">
                    <p className="flex items-center gap-2 font-medium">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
                      {primary.institution}
                    </p>
                    {primary.university && (
                      <p className="flex items-center gap-2 text-[#525252] dark:text-[#A5A5A5]">
                        <Landmark className="h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
                        Affiliated with {primary.university}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-4 py-2 text-xs font-semibold text-[#0A0A0A] dark:text-white">
                <Calendar className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                {primary.duration}
              </div>
            </div>

            {primary.highlights && primary.highlights.length > 0 && (
              <div className="relative mt-8 flex flex-wrap gap-2.5 border-t border-black/[0.06] dark:border-white/[0.06] pt-6">
                {primary.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141414] px-4 py-2 text-xs font-medium text-[#262626] dark:text-[#E5E5E5]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                    {highlight}
                  </span>
                ))}
              </div>
            )}
          </article>
          </Tilt3D>
        </Reveal>

        {/* Earlier Academic Background */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {previous.map((edu, idx) => (
            <Reveal key={edu.degree} delay={0.12 + idx * 0.08} className="h-full">
              <Tilt3D maxTilt={6} glare className="h-full rounded-2xl">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 transition-colors duration-300 hover:border-[#22C55E]/35">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3 py-1 text-[11px] font-semibold text-[#525252] dark:text-[#A5A5A5]">
                      {edu.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#A5A5A5]">
                      <Calendar className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                    {edu.degree}
                  </h3>
                  {edu.specialization && (
                    <p className="mt-1 text-xs font-medium text-[#16A34A] dark:text-[#22C55E]">
                      Specialization: {edu.specialization}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-[#525252] dark:text-[#A5A5A5]">
                    {edu.institution}
                  </p>
                </div>

                {edu.university && (
                  <p className="mt-4 border-t border-black/[0.06] dark:border-white/[0.06] pt-3 text-xs text-[#737373] dark:text-[#A5A5A5]">
                    {edu.university} · {edu.courseType}
                  </p>
                )}
              </article>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
