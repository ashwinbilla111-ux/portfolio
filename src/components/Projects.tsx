import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  FolderOpen,
  Info,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Tilt3D } from './Tilt3D';

interface ProjectsProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function Projects({ selectedProject, onSelectProject }: ProjectsProps) {
  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section
      id="projects"
      className="relative border-b border-black/[0.06] dark:border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
              04 / Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              Selected work &amp; academic records.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
              Honest representation only — no fabricated demos, metrics, or invented case studies.
              Full documentation and live links can be added as projects are published.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] px-4 py-2 text-xs text-[#525252] dark:text-[#A5A5A5]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
              Live Demo buttons appear when real URLs are provided
            </div>
          </Reveal>
        </div>

        {/* 2-Column Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const isPlaceholder = project.status === 'Placeholder';
            return (
              <Reveal key={project.id} delay={idx * 0.1} className="h-full">
                <Tilt3D maxTilt={7} glare className="h-full rounded-3xl">
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-colors duration-300 hover:border-[#22C55E]/45 hover:shadow-cardLight dark:hover:shadow-emeraldGlow ${
                      isPlaceholder
                        ? 'border-dashed border-black/15 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#111111]/80'
                        : 'border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111]'
                    }`}
                  >
                  {/* Visual Preview Header */}
                  <div className="relative flex h-44 flex-col justify-between overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-[#141414] p-6">
                    <div
                      className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-80"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#22C55E]/[0.08] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <div className="relative flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.06em] ${
                          project.status === 'Live'
                            ? 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#15803D] dark:text-[#22C55E]'
                            : project.status === 'Academic Record'
                            ? 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#15803D] dark:text-[#22C55E]'
                            : 'border-black/10 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#1B1B1B] text-[#525252] dark:text-[#A5A5A5]'
                        }`}
                      >
                        {project.status === 'Placeholder' ? (
                          <Clock className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {project.status}
                      </span>

                      {project.year && (
                        <span className="text-xs font-medium text-[#737373] dark:text-[#A5A5A5]">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <div style={{ transform: 'translateZ(20px)' }} className="relative flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E] transition-transform duration-300 group-hover:scale-105">
                        {isPlaceholder ? (
                          <FolderOpen className="h-5 w-5" />
                        ) : (
                          <FolderGit2 className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#A5A5A5]">
                          {project.category}
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
                      {project.shortDescription}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] px-3 py-1 text-[11px] font-medium text-[#404040] dark:text-[#D4D4D4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#141414] px-5 text-xs font-semibold text-[#0A0A0A] dark:text-white transition-all hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#22C55E] px-5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#16A34A]"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#111111] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141414] px-6 py-5 sm:px-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D] dark:text-[#22C55E]">
                      {selectedProject.status}
                    </span>
                    <span className="text-xs text-[#737373] dark:text-[#A5A5A5]">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="max-h-[70vh] overflow-y-auto px-6 py-6 sm:px-7">
                <p className="text-sm leading-relaxed text-[#404040] dark:text-[#D4D4D4]">
                  {selectedProject.detailedDescription}
                </p>

                <div className="mt-6 rounded-2xl border border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFA] dark:bg-[#141414] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A5A5A5]">
                    Status Notes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.notes.map((note) => (
                      <li
                        key={note}
                        className="flex items-start gap-2.5 text-sm text-[#404040] dark:text-[#D4D4D4]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#22C55E]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A5A5A5]">
                    Tags
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#141414] px-3 py-1 text-xs font-medium text-[#262626] dark:text-[#E5E5E5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141414] px-6 py-4 sm:px-7">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#22C55E] px-5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#16A34A]"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/15 dark:border-white/15 px-5 text-xs font-semibold text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]"
                  >
                    Source Code
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex h-10 items-center rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] px-5 text-xs font-semibold text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
