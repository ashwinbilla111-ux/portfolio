import { Briefcase, Calculator, Globe2, GraduationCap, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

const HIGHLIGHT_ICONS = [GraduationCap, Calculator, Briefcase, Users];

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-black/[0.06] dark:border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
                01 / About
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                {PORTFOLIO_DATA.about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
              {PORTFOLIO_DATA.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Languages Card */}
            <Reveal
              delay={0.18}
              className="mt-8 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#404040] dark:text-[#D4D4D4]">
                <Globe2 className="h-4 w-4 text-[#16A34A] dark:text-[#22C55E]" />
                Languages
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PORTFOLIO_DATA.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-[#141414] px-4 py-3"
                  >
                    <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      {lang.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#16A34A] dark:text-[#22C55E]">
                      {lang.proficiency}
                    </p>
                    <p className="mt-1 text-[11px] text-[#737373] dark:text-[#A5A5A5]">
                      {lang.skills}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Highlight Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PORTFOLIO_DATA.about.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                    <Tilt3D maxTilt={7} glare className="h-full rounded-2xl">
                      <div className="group flex h-full flex-col rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 transition-colors duration-300 hover:border-[#22C55E]/40 hover:shadow-cardLight dark:hover:shadow-emeraldGlow">
                        <div
                          style={{ transform: 'translateZ(20px)' }}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E] transition-colors group-hover:bg-[#22C55E] group-hover:text-[#050505]"
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3
                          style={{ transform: 'translateZ(14px)' }}
                          className="mt-5 font-display text-lg font-bold text-[#0A0A0A] dark:text-white"
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
                          {item.description}
                        </p>
                      </div>
                    </Tilt3D>
                  </Reveal>
                );
              })}
            </div>

            {/* Interests Strip */}
            <Reveal
              delay={0.28}
              className="mt-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A5A5A5]">
                Areas of Interest (From Resume)
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-[#262626] dark:text-[#E5E5E5] transition-colors hover:border-[#22C55E]/50 hover:text-[#16A34A] dark:hover:text-[#22C55E]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
