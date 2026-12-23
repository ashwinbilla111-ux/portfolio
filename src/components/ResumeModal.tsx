import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#111111] shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="no-print flex items-center justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141414] px-6 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#16A34A] dark:text-[#22C55E]">
                Verified Resume Summary
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#111111] px-4 text-xs font-semibold text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume summary"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div id="resume-summary-print" className="overflow-y-auto px-6 py-7 sm:px-8">
              {/* Top Identity */}
              <div className="border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
                <h2
                  id="resume-modal-title"
                  className="font-display text-3xl font-bold text-[#0A0A0A] dark:text-white"
                >
                  {PORTFOLIO_DATA.profile.fullName}
                </h2>
                <p className="mt-1 text-base font-medium text-[#16A34A] dark:text-[#22C55E]">
                  {PORTFOLIO_DATA.profile.role}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#525252] dark:text-[#A5A5A5]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                    {PORTFOLIO_DATA.profile.phoneDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                    {PORTFOLIO_DATA.profile.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                    {PORTFOLIO_DATA.profile.location}
                  </span>
                </div>
              </div>

              {/* Objective */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                  Profile
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#262626] dark:text-[#E5E5E5]">
                  {PORTFOLIO_DATA.profile.heroDescription} Pursuing B.Com (Computer Application)
                  with an interest in business applications, accounting, finance, and workplace
                  operations.
                </p>
              </div>

              {/* Experience */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                  Experience
                </h3>
                {PORTFOLIO_DATA.experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="mt-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFA] dark:bg-[#141414] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                        {exp.role} — {exp.organization}
                      </p>
                      <span className="text-xs font-semibold text-[#16A34A] dark:text-[#22C55E]">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#737373] dark:text-[#A5A5A5]">
                      {exp.sector}
                    </p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#404040] dark:text-[#D4D4D4]">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                  Education
                </h3>
                <div className="mt-3 space-y-2.5">
                  <div className="rounded-2xl border border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFA] dark:bg-[#141414] p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                        {PORTFOLIO_DATA.education.primary.degree}
                      </p>
                      <span className="text-xs font-semibold text-[#16A34A] dark:text-[#22C55E]">
                        {PORTFOLIO_DATA.education.primary.duration} ·{' '}
                        {PORTFOLIO_DATA.education.primary.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#525252] dark:text-[#A5A5A5]">
                      {PORTFOLIO_DATA.education.primary.institution} (
                      {PORTFOLIO_DATA.education.primary.university})
                    </p>
                  </div>
                  {PORTFOLIO_DATA.education.previous.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-black/[0.06] dark:border-white/[0.06] px-4 py-3 text-xs"
                    >
                      <span className="font-medium text-[#262626] dark:text-[#E5E5E5]">
                        {edu.degree}
                        {edu.specialization ? ` — ${edu.specialization}` : ''} ({edu.university})
                      </span>
                      <span className="text-[#737373] dark:text-[#A5A5A5]">{edu.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills & Languages */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                    Core Skills
                  </h3>
                  <div className="mt-3 space-y-2 text-xs">
                    {PORTFOLIO_DATA.skillGroups.map((group) => (
                      <p key={group.id} className="text-[#404040] dark:text-[#D4D4D4]">
                        <span className="font-semibold text-[#0A0A0A] dark:text-white">
                          {group.title}:
                        </span>{' '}
                        {group.skills.map((s) => s.name).join(', ')}
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                    Languages
                  </h3>
                  <div className="mt-3 space-y-1.5 text-xs text-[#404040] dark:text-[#D4D4D4]">
                    {PORTFOLIO_DATA.languages.map((lang) => (
                      <p key={lang.name}>
                        <span className="font-semibold text-[#0A0A0A] dark:text-white">
                          {lang.name}:
                        </span>{' '}
                        {lang.proficiency} ({lang.skills})
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Academic Project Record & References */}
              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-black/[0.08] dark:border-white/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                    Academic Project Record
                  </h3>
                  <p className="mt-2 text-xs text-[#404040] dark:text-[#D4D4D4]">
                    Karthick Traders (listed in official academic records; detailed summary pending
                    publication).
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#525252] dark:text-[#A5A5A5]">
                    Academic References
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#404040] dark:text-[#D4D4D4]">
                    {PORTFOLIO_DATA.references.map((ref) => (
                      <li key={ref.name}>
                        <span className="font-semibold text-[#0A0A0A] dark:text-white">
                          {ref.name}
                        </span>{' '}
                        — {ref.designation}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-[11px] text-[#737373] dark:text-[#888888]">
                    Reference contact details available upon direct request.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141414] px-6 py-4">
              <a
                href={PORTFOLIO_DATA.profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#22C55E] px-5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#16A34A]"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-full border border-black/15 dark:border-white/15 px-5 text-xs font-semibold text-[#0A0A0A] dark:text-white transition-colors hover:border-[#22C55E]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
