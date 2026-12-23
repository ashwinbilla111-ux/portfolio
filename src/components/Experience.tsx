import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-b border-black/[0.06] dark:border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
            03 / Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            Hands-on workplace exposure.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
            Developing practical operational, customer handling, and office coordination skills in a
            live trading environment.
          </p>
        </Reveal>

        {/* Vertical Animated Timeline */}
        <div className="relative mt-12 pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            className="absolute bottom-2 left-[11px] top-2 w-px bg-black/10 dark:bg-white/10 sm:left-[15px]"
            aria-hidden="true"
          />
          {/* Animated emerald progress line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#22C55E] via-[#22C55E]/70 to-transparent sm:left-[15px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {PORTFOLIO_DATA.experience.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1} className="relative">
                {/* Timeline node */}
                <span
                  className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#22C55E] bg-white dark:bg-[#070707] sm:-left-12 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22C55E] sm:h-2.5 sm:w-2.5" />
                </span>

                <Tilt3D maxTilt={4} glare hoverScale={1.008} className="rounded-3xl">
                  <article className="group rounded-3xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 transition-colors duration-300 hover:border-[#22C55E]/40 hover:shadow-cardLight dark:hover:shadow-emeraldGlow sm:p-8 lg:p-10">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#15803D] dark:text-[#22C55E]">
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                          </span>
                          Current Role
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3 py-1 text-[11px] font-medium text-[#525252] dark:text-[#A5A5A5]">
                          <Briefcase className="h-3 w-3 text-[#16A34A] dark:text-[#22C55E]" />
                          {item.type}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white sm:text-3xl">
                        {item.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#404040] dark:text-[#D4D4D4]">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Building2 className="h-4 w-4 text-[#16A34A] dark:text-[#22C55E]" />
                          {item.organization}
                        </span>
                        <span className="text-[#A5A5A5] dark:text-[#4A4A4A]" aria-hidden="true">
                          •
                        </span>
                        <span className="text-[#737373] dark:text-[#A5A5A5]">{item.sector}</span>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-4 py-2 text-xs font-semibold text-[#0A0A0A] dark:text-white">
                      <Calendar className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                      {item.duration}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-8 border-t border-black/[0.06] dark:border-white/[0.06] pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A5A5A5]">
                      Key Responsibilities &amp; Exposure
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                      {item.responsibilities.map((responsibility, rIdx) => (
                        <motion.li
                          key={responsibility}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.08 * rIdx,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-start gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-[#141414] p-4 transition-colors hover:border-[#22C55E]/35"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
                          <span className="text-sm leading-relaxed text-[#262626] dark:text-[#E5E5E5]">
                            {responsibility}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </article>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
