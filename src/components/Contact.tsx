import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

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

const INQUIRY_TOPICS = [
  'Hiring / Full-Time Role',
  'Web & API Security Review',
  'Full-Stack Development',
  'DevOps & Linux Hardening',
];

const WORK_MODES = ['On-site', 'Remote', 'Hybrid'];

export function Contact() {
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoPrepared, setMailtoPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const primaryEmail = 'gunarathnayenuka@gmail.com';

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please add a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const getEffectiveSubject = () =>
    formData.subject.trim() || `${selectedTopic} — Portfolio Inquiry`;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(getEffectiveSubject());
    const body = encodeURIComponent(
      `Topic: ${selectedTopic}\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    return `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppSend = () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const text = encodeURIComponent(
      `Hi Yenuka,\n\nTopic: ${selectedTopic}\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.open(`https://wa.me/94701013834?text=${text}`, '_blank', 'noopener,noreferrer');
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
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard unavailable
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
          description="Hiring for a Cybersecurity Engineer, AppSec, DevOps, or Full-Stack role—or need an authorized security review? Reach out via WhatsApp, email, or LinkedIn."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column — Friendly Dark-Glass Connect Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-5"
          >
            <div className="space-y-3.5">
              <a
                href="https://wa.me/94701013834"
                target="_blank"
                rel="noreferrer"
                className="surface-panel surface-panel-hover group flex items-center justify-between rounded-xl p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400">
                      WHATSAPP CONNECT
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-white">+94 70 101 3834</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-300" />
              </a>

              <div className="surface-panel flex items-center justify-between rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400">
                      DIRECT EMAIL
                    </p>
                    <a
                      href={`mailto:${primaryEmail}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-white hover:text-sky-300"
                    >
                      {primaryEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 hover:border-sky-400/50 hover:text-sky-200"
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
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://www.linkedin.com/in/yenuka-gunarathna-a97998360/"
                  target="_blank"
                  rel="noreferrer"
                  className="surface-panel surface-panel-hover flex items-center gap-2.5 rounded-xl p-3.5 text-xs font-bold text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-sky-300" />
                  <span>LinkedIn ↗</span>
                </a>
                <a
                  href="https://github.com/gunarathnayenuka-coder"
                  target="_blank"
                  rel="noreferrer"
                  className="surface-panel surface-panel-hover flex items-center gap-2.5 rounded-xl p-3.5 text-xs font-bold text-white"
                >
                  <GitHubIcon className="h-4 w-4 text-indigo-300" />
                  <span>GitHub ↗</span>
                </a>
              </div>
            </div>

            {/* Work Arrangement & CV Card */}
            <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-br from-teal-500/10 via-sky-500/10 to-indigo-500/12 p-5">
              <p className="font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase text-sky-300">
                Work Arrangement &amp; Resume
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {WORK_MODES.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {mode}
                  </span>
                ))}
              </div>
              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  download="Yenuka_Gunarathna_CV.pdf"
                  className="btn-aurora mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-extrabold tracking-wider uppercase text-slate-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column — Selectable Topic Chips + Validated Inquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="min-w-0 lg:col-span-7"
          >
            <SpotlightCard className="rounded-2xl p-6 sm:p-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-sky-400 to-indigo-500"
                aria-hidden="true"
              />

              <p className="mb-3 font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase text-sky-200">
                WHAT WOULD YOU LIKE TO DISCUSS?
              </p>
              <div className="mb-6 flex flex-wrap gap-2">
                {INQUIRY_TOPICS.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'border-sky-400/60 bg-sky-400/18 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-wider uppercase text-slate-300"
                    >
                      Your Name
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
                      placeholder="Alex Silva"
                      className="w-full rounded-xl border border-white/12 bg-[#060B1A] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-wider uppercase text-slate-300"
                    >
                      Email Address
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
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/12 bg-[#060B1A] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-wider uppercase text-slate-300"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder={`${selectedTopic} — Yenuka Gunarathna`}
                    className="w-full rounded-xl border border-white/12 bg-[#060B1A] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-wider uppercase text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share details about your role, security scope, or project timeline..."
                    className="w-full resize-y rounded-xl border border-white/12 bg-[#060B1A] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="btn-aurora inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-widest uppercase text-slate-950"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send via WhatsApp →
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-display text-xs font-bold tracking-wider uppercase text-white transition-colors hover:border-sky-400/50 hover:bg-sky-400/12"
                  >
                    <Send className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    Email Draft
                  </button>
                </div>

                {mailtoPrepared && (
                  <p className="rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-4 py-2.5 font-mono text-xs text-emerald-200">
                    Pre-addressed email draft opened in your mail client ({primaryEmail}).
                  </p>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
