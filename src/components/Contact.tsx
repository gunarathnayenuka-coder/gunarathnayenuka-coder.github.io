import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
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

const CHANNEL_COLORS: Record<ContactChannel['id'], string> = {
  email: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
  linkedin: 'border-blue-400/40 bg-blue-500/15 text-blue-300',
  github: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
  whatsapp: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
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
      // Clipboard API unavailable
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
    <section id="contact" className="relative py-18 sm:py-22 lg:py-24">
      <div className="section-hairline mx-auto mb-16 max-w-7xl" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          eyebrow="Hire & Collaborate"
          title="LET'S BUILD SOMETHING SECURE."
          description="Hiring for a Cybersecurity Engineer, AppSec, DevOps, or Full-Stack role—or need an authorized security review? Let's connect."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column — Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="flex min-w-0 flex-col justify-between space-y-5 lg:col-span-5"
          >
            <div className="space-y-3.5">
              {PROFILE.contacts.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                const isExternal = channel.href && !channel.href.startsWith('mailto:');

                return (
                  <div
                    key={channel.id}
                    className="surface-panel surface-panel-hover rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${CHANNEL_COLORS[channel.id]}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-slate-400">
                            {channel.label}
                          </p>
                          {channel.configured && channel.href ? (
                            <a
                              href={channel.href}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noreferrer' : undefined}
                              className="mt-0.5 block truncate text-sm font-semibold text-white transition-colors hover:text-cyan-300"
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
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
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
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {PROFILE.cvUrl && (
              <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-emerald-500/15 via-cyan-500/12 to-indigo-500/15 p-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase text-cyan-300">
                  Recruiter Quick Access
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  Need a PDF copy for ATS or hiring review? Download my latest CV directly.
                </p>
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="btn-aurora mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase text-slate-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
              </div>
            )}
          </motion.div>

          {/* Right Column — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="surface-panel relative min-w-0 overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500"
              aria-hidden="true"
            />
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-semibold tracking-wider uppercase text-slate-200"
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
                    className="w-full rounded-xl border border-white/15 bg-[#060B1E] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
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
                    className="mb-2 block font-mono text-xs font-semibold tracking-wider uppercase text-slate-200"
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
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-[#060B1E] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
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
                  className="mb-2 block font-mono text-xs font-semibold tracking-wider uppercase text-slate-200"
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
                  placeholder="Hiring inquiry, security review, or collaboration"
                  className="w-full rounded-xl border border-white/15 bg-[#060B1E] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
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
                  className="mb-2 block font-mono text-xs font-semibold tracking-wider uppercase text-slate-200"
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
                  placeholder="Share details about your role, security scope, or project timeline..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#060B1E] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition-colors focus:border-cyan-400 focus:outline-none"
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
                  className="btn-aurora inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-xs font-bold tracking-[0.12em] uppercase text-slate-950"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Open Email Draft
                </button>

                <span className="font-mono text-[11px] text-slate-400">
                  Frontend-only mailto: handoff
                </span>
              </div>

              {mailtoPrepared && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/12 p-4 text-xs text-emerald-100"
                >
                  <p className="font-mono font-bold uppercase tracking-wider text-emerald-300">
                    Email Draft Prepared
                  </p>
                  <p className="mt-1.5 leading-relaxed text-slate-200">
                    Your browser was asked to open your mail app addressed to{' '}
                    <span className="font-mono text-cyan-300">{primaryEmail}</span>. If no mail
                    client opened, copy the formatted message below:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Launch Mail Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyInquiry}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white hover:border-cyan-400/50"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Inquiry Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Inquiry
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
