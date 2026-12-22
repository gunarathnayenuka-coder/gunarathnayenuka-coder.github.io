import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { useState, type ComponentType, type FormEvent, type SVGProps } from 'react';
import { PROFILE, type ContactChannel } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

interface FormDataState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const CHANNEL_ICONS: Record<ContactChannel['id'], ComponentType<SVGProps<SVGSVGElement>>> = {
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  whatsapp: MessageSquare,
};

export function Contact() {
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoPrepared, setMailtoPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const primaryEmail =
    PROFILE.contacts.find((c) => c.id === 'email' && c.configured)?.value ?? '';

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      nextErrors.message = 'Please include at least 12 characters describing your request.';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    return `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMailtoPrepared(false);
      return;
    }

    setMailtoPrepared(true);
    if (primaryEmail) {
      window.location.href = buildMailtoHref();
    }
  };

  const handleCopyEmail = async () => {
    if (!primaryEmail) return;
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyInquiry = async () => {
    const formatted = `To: ${primaryEmail}\nSubject: [Portfolio Inquiry] ${formData.subject.trim()}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedInquiry(true);
      setTimeout(() => setCopiedInquiry(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="section-hairline mx-auto mb-20 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          eyebrow="Contact"
          title="LET'S BUILD SOMETHING SECURE."
          description="Have a cybersecurity challenge, software engineering project, or collaboration opportunity? Let's connect."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column — Direct Configurable Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
            className="flex min-w-0 flex-col justify-between space-y-6 lg:col-span-5"
          >
            <div className="space-y-3.5">
              {PROFILE.contacts.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                const isExternal =
                  channel.href && !channel.href.startsWith('mailto:');

                return (
                  <div
                    key={channel.id}
                    className="surface-panel rounded-lg p-4 transition-colors hover:border-emerald-500/35"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${
                            channel.configured
                              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                              : 'border-slate-800 bg-slate-900/70 text-slate-500'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-slate-500">
                            {channel.label}
                          </p>
                          {channel.configured && channel.href ? (
                            <a
                              href={channel.href}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noreferrer' : undefined}
                              className="mt-0.5 block truncate text-sm font-medium text-slate-100 transition-colors hover:text-emerald-300"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <p className="mt-0.5 truncate font-mono text-xs text-slate-400">
                              {channel.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {channel.id === 'email' && channel.configured ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded border border-slate-700 bg-slate-900/80 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      ) : channel.configured && channel.href ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${channel.label}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-slate-800 text-slate-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="shrink-0 rounded border border-slate-800 bg-slate-900/60 px-2 py-1 font-mono text-[10px] text-slate-500">
                          Configurable
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-[#060B15]/90 p-5">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-emerald-400">
                Frontend-Only Delivery Note
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                This portfolio runs strictly on the frontend with zero backend storage. Submitting
                the form validates your details and prepares a pre-addressed email draft in your
                default mail client via <code className="font-mono text-slate-300">mailto:</code>.
              </p>
            </div>
          </motion.div>

          {/* Right Column — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.08 }}
            className="surface-panel min-w-0 rounded-xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider uppercase text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-md border border-slate-800 bg-[#060B15] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-500/60 focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider uppercase text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@domain.com"
                    className="w-full rounded-md border border-slate-800 bg-[#060B15] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-500/60 focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider uppercase text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Security review, full-stack build, or collaboration"
                  className="w-full rounded-md border border-slate-800 bg-[#060B15] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-500/60 focus:outline-none"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider uppercase text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share context about your project, scope, timeline, or technical goals..."
                  className="w-full resize-y rounded-md border border-slate-800 bg-[#060B15] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-emerald-500/60 focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-md bg-emerald-500 px-6 py-3 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-slate-950 transition-all hover:bg-emerald-400 hover:shadow-[0_12px_28px_-10px_rgba(16,185,129,0.55)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Open Email Draft
                </button>

                <span className="font-mono text-[11px] text-slate-500">
                  Opens your default email client via mailto:
                </span>
              </div>

              {mailtoPrepared && (
                <div
                  role="status"
                  className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-200"
                >
                  <p className="font-mono font-semibold uppercase tracking-wider text-emerald-300">
                    Email Draft Prepared (No Backend Submission)
                  </p>
                  <p className="mt-1.5 leading-relaxed text-slate-300">
                    Your browser was asked to open your mail client addressed to{' '}
                    <span className="font-mono text-emerald-300">{primaryEmail}</span>. If no mail
                    app opened automatically, you can copy your formatted inquiry below and send it
                    directly.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Launch Mail Client Again
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900/80 px-3 py-1.5 font-mono text-[11px] text-slate-200 hover:border-emerald-500/40"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Inquiry Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Formatted Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
