import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a brief subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLastWhatsAppUrl(null);
      return;
    }

    const composedMessage = [
      `Hello Ashwin Kumar,`,
      '',
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Subject: ${form.subject.trim()}`,
      '',
      `Message:`,
      form.message.trim(),
    ].join('\n');

    const whatsappHref = `https://wa.me/${PORTFOLIO_DATA.profile.whatsappNumber}?text=${encodeURIComponent(
      composedMessage
    )}`;

    setErrors({});
    setLastWhatsAppUrl(whatsappHref);
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#16A34A] dark:text-[#22C55E]">
            06 / Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            Let&apos;s connect for internships &amp; opportunities.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A5A5A5]">
            Fill out the form to prepare your message and continue directly on WhatsApp, or reach
            out using email or phone.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <Reveal delay={0.06}>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-5 transition-colors hover:border-[#22C55E]/40">
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="flex min-w-0 items-center gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#A5A5A5]">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#0A0A0A] dark:text-white">
                      {PORTFOLIO_DATA.profile.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_DATA.profile.email, 'email')}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] text-[#525252] dark:text-[#A5A5A5] transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-[#22C55E]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Reveal>

            {/* Phone Card */}
            <Reveal delay={0.1}>
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-5 transition-colors hover:border-[#22C55E]/40">
                <a href={PORTFOLIO_DATA.profile.phoneHref} className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#A5A5A5]">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0A0A0A] dark:text-white">
                      {PORTFOLIO_DATA.profile.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_DATA.profile.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  title="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] text-[#525252] dark:text-[#A5A5A5] transition-colors hover:border-[#22C55E] hover:text-[#16A34A] dark:hover:text-[#22C55E]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-[#22C55E]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Reveal>

            {/* Location Card */}
            <Reveal delay={0.14}>
              <div className="flex items-center gap-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#22C55E]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#A5A5A5]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0A0A0A] dark:text-white">
                    {PORTFOLIO_DATA.profile.location}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Direct WhatsApp Card */}
            <Reveal delay={0.18}>
              <a
                href={PORTFOLIO_DATA.profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#22C55E]/35 bg-[#22C55E]/[0.08] p-5 transition-all hover:bg-[#22C55E]/[0.14]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-[#050505]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                      Chat on WhatsApp
                    </p>
                    <p className="mt-0.5 text-xs text-[#525252] dark:text-[#A5A5A5]">
                      Open a direct conversation with Ashwin
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#16A34A] dark:text-[#22C55E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          {/* Right Column: Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#111111] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] dark:text-[#D4D4D4]"
                  >
                    Full Name <span className="text-[#16A34A] dark:text-[#22C55E]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`mt-2 h-12 w-full rounded-xl border bg-white dark:bg-[#141414] px-4 text-sm text-[#0A0A0A] dark:text-white placeholder:text-[#A5A5A5] dark:placeholder:text-[#666666] transition-colors ${
                      errors.fullName
                        ? 'border-red-500'
                        : 'border-black/10 dark:border-white/10 focus:border-[#22C55E]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] dark:text-[#D4D4D4]"
                  >
                    Email Address <span className="text-[#16A34A] dark:text-[#22C55E]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`mt-2 h-12 w-full rounded-xl border bg-white dark:bg-[#141414] px-4 text-sm text-[#0A0A0A] dark:text-white placeholder:text-[#A5A5A5] dark:placeholder:text-[#666666] transition-colors ${
                      errors.email
                        ? 'border-red-500'
                        : 'border-black/10 dark:border-white/10 focus:border-[#22C55E]'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] dark:text-[#D4D4D4]"
                >
                  Subject <span className="text-[#16A34A] dark:text-[#22C55E]">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship opportunity / Inquiry"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`mt-2 h-12 w-full rounded-xl border bg-white dark:bg-[#141414] px-4 text-sm text-[#0A0A0A] dark:text-white placeholder:text-[#A5A5A5] dark:placeholder:text-[#666666] transition-colors ${
                    errors.subject
                      ? 'border-red-500'
                      : 'border-black/10 dark:border-white/10 focus:border-[#22C55E]'
                  }`}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] dark:text-[#D4D4D4]"
                >
                  Message <span className="text-[#16A34A] dark:text-[#22C55E]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`mt-2 w-full resize-y rounded-xl border bg-white dark:bg-[#141414] p-4 text-sm text-[#0A0A0A] dark:text-white placeholder:text-[#A5A5A5] dark:placeholder:text-[#666666] transition-colors ${
                    errors.message
                      ? 'border-red-500'
                      : 'border-black/10 dark:border-white/10 focus:border-[#22C55E]'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] px-6 text-xs font-bold uppercase tracking-[0.12em] text-[#050505] transition-all duration-200 hover:bg-[#16A34A] hover:shadow-[0_12px_30px_-8px_rgba(34,197,94,0.55)] active:scale-[0.99] sm:text-[13px]"
              >
                <Send className="h-4 w-4" />
                SUBMIT &amp; REDIRECT TO WHATSAPP
              </button>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#737373] dark:text-[#A5A5A5]">
                Submitting opens WhatsApp with your details prefilled — nothing is sent
                automatically until you tap Send in WhatsApp.
              </p>

              <AnimatePresence>
                {lastWhatsAppUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    role="status"
                    className="mt-5 rounded-2xl border border-[#22C55E]/40 bg-[#22C55E]/10 p-4 text-sm text-[#0A0A0A] dark:text-white"
                  >
                    <p className="font-semibold text-[#15803D] dark:text-[#22C55E]">
                      WhatsApp draft ready
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#404040] dark:text-[#D4D4D4]">
                      We attempted to open WhatsApp with your prefilled message. Please review and
                      press Send inside WhatsApp. Your message was not sent automatically.
                    </p>
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#22C55E] underline underline-offset-4 hover:opacity-80"
                    >
                      Open WhatsApp link again
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
