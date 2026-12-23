import { FileText, Mail, MessageCircle, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#050505]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.12em] text-[#0A0A0A] dark:text-white"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
              ASHWIN KUMAR
            </a>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
              {PORTFOLIO_DATA.profile.role} · {PORTFOLIO_DATA.profile.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PORTFOLIO_DATA.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-[#525252] dark:text-[#A5A5A5] transition-colors hover:text-[#16A34A] dark:hover:text-[#22C55E]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#525252] dark:text-[#A5A5A5] transition-colors hover:text-[#16A34A] dark:hover:text-[#22C55E]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume Summary
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              aria-label="Send email to Ashwin Kumar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#525252] dark:text-[#A5A5A5] transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.profile.phoneHref}
              aria-label="Call Ashwin Kumar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#525252] dark:text-[#A5A5A5] transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open WhatsApp chat with Ashwin Kumar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#111111] text-[#525252] dark:text-[#A5A5A5] transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-black/[0.06] dark:border-white/[0.06] pt-6 pr-14 text-xs text-[#737373] dark:text-[#888888] sm:flex-row sm:items-center sm:justify-between sm:pr-16">
          <p>© {year} {PORTFOLIO_DATA.profile.fullName}. All rights reserved.</p>
          <p>Built with verified academic &amp; resume details.</p>
        </div>
      </div>
    </footer>
  );
}
