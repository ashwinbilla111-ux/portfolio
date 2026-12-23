import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, MapPin, MessageCircle, User } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HeroScene3D } from './HeroScene3D';
import { Tilt3D } from './Tilt3D';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06]"
    >
      {/* Subtle grid background + gentle emerald ambient light + interactive 3D polyhedron */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-100" aria-hidden="true" />
      <HeroScene3D />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#22C55E]/[0.07] dark:bg-[#22C55E]/[0.09] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white dark:from-[#070707] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/[0.08] px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#15803D] dark:text-[#22C55E]">
                {PORTFOLIO_DATA.profile.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl lg:text-6xl xl:text-[64px]"
            >
              Hi, I&apos;m{' '}
              <span className="text-[#16A34A] dark:text-[#22C55E]">Ashwin Kumar.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-lg font-medium text-[#262626] dark:text-[#E5E5E5] sm:text-xl lg:text-2xl"
            >
              {PORTFOLIO_DATA.profile.role}.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] dark:text-[#A5A5A5] sm:text-[17px]"
            >
              {PORTFOLIO_DATA.profile.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#22C55E] px-6 text-sm font-semibold text-[#050505] transition-all duration-200 hover:bg-[#16A34A] hover:shadow-[0_10px_28px_-8px_rgba(34,197,94,0.55)] active:scale-[0.98]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] px-6 text-sm font-semibold text-[#0A0A0A] dark:text-white transition-all duration-200 hover:border-[#22C55E]/60 hover:bg-black/[0.02] dark:hover:bg-[#141414] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4 text-[#16A34A] dark:text-[#22C55E]" />
                Resume Summary
              </button>

              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-transparent px-4 text-sm font-semibold text-[#404040] dark:text-[#D4D4D4] transition-colors hover:text-[#16A34A] dark:hover:text-[#22C55E]"
              >
                <MessageCircle className="h-4 w-4" />
                Let&apos;s Talk
              </a>
            </motion.div>

            {/* Stats Grid with subtle 3D tilt */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4"
            >
              {PORTFOLIO_DATA.stats.map((stat) => (
                <Tilt3D key={stat.label} maxTilt={10} glare hoverScale={1.03} className="rounded-2xl">
                  <div className="group h-full rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA]/90 dark:bg-[#111111]/90 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-[#22C55E]/45">
                    <p
                      style={{ transform: 'translateZ(18px)' }}
                      className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white group-hover:text-[#16A34A] dark:group-hover:text-[#22C55E] transition-colors"
                    >
                      {stat.value}
                    </p>
                    <p
                      style={{ transform: 'translateZ(12px)' }}
                      className="mt-1 text-xs font-medium leading-snug text-[#404040] dark:text-[#D4D4D4]"
                    >
                      {stat.label}
                    </p>
                    {stat.detail && (
                      <p className="mt-0.5 text-[11px] text-[#737373] dark:text-[#7A7A7A]">
                        {stat.detail}
                      </p>
                    )}
                  </div>
                </Tilt3D>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN — Original Portrait Frame with Layered 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20, rotateY: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1200 }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:max-w-[400px]"
          >
            <Tilt3D maxTilt={9} perspective={1200} glare hoverScale={1.02} className="rounded-[28px]">
              <div className="relative preserve-3d">
                {/* Back-plane subtle wireframe accent */}
                <div
                  style={{ transform: 'translateZ(-18px)' }}
                  className="pointer-events-none -inset-3 absolute rounded-[34px] border border-black/[0.08] dark:border-white/[0.08]"
                  aria-hidden="true"
                />
                {/* Elevated corner bracket */}
                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="pointer-events-none -bottom-2 -right-2 absolute h-24 w-24 rounded-br-[32px] border-b-2 border-r-2 border-[#22C55E]/65"
                  aria-hidden="true"
                />

                <figure
                  style={{ transform: 'translateZ(12px)' }}
                  className="relative overflow-hidden rounded-[28px] border border-black/10 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#111111] shadow-cardLight dark:shadow-cardDark"
                >
                  {/* Original Photo — unedited, undistorted; slight overflow crop hides original thin black border */}
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-[#EAEAEA] dark:bg-[#141414]">
                    {!imageError ? (
                      <img
                        src={PORTFOLIO_DATA.profile.portraitSrc}
                        alt={PORTFOLIO_DATA.profile.portraitAlt}
                        loading="eager"
                        decoding="async"
                        onError={() => setImageError(true)}
                        className="h-full w-full scale-[1.04] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]">
                          <User className="h-9 w-9" />
                        </div>
                        <p className="mt-4 font-display text-base font-semibold text-[#0A0A0A] dark:text-white">
                          Original Portrait Photo
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
                          Place your original image as{' '}
                          <code className="rounded bg-black/5 dark:bg-white/10 px-1.5 py-0.5 text-[11px]">
                            public/ashwin-portrait.jpg
                          </code>{' '}
                          to display it here without edits or distortion.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Clean Bottom Caption Bar — never obscures the portrait */}
                  <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#111111] px-5 py-4">
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                        {PORTFOLIO_DATA.profile.fullName}
                      </p>
                      <p className="mt-0.5 flex items-start gap-1.5 text-xs text-[#525252] dark:text-[#A5A5A5]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
                        <span>{PORTFOLIO_DATA.profile.location}</span>
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#15803D] dark:text-[#22C55E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                      {PORTFOLIO_DATA.profile.statusLabel}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
