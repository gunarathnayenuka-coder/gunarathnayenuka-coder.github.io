import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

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
    <section id="contact" className="bg-warm-glow relative overflow-hidden bg-[#fafaf8] py-22 sm:py-28">
      {/* Subtle Giant Ghost Watermark (Exact Reference Studio Touch!) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 -bottom-10 hidden font-display text-[13rem] leading-none font-black tracking-tighter uppercase text-[#111111]/[0.025] select-none lg:block"
      >
        SECURE
      </span>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Friendly Editorial Heading & Rounded Connect Cards */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-5 font-mono text-[11px] tracking-[0.38em] uppercase text-[#111111]/45">
              08 ——— GET STARTED
            </p>

            <h2 className="font-display text-5xl leading-[0.92] font-black tracking-[-0.05em] uppercase text-[#111111] sm:text-6xl">
              <span className="block">LET&apos;S BUILD</span>
              <span className="block">SOMETHING</span>
              <span className="block text-[#ff6b35]">SECURE.</span>
            </h2>

            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#111111]/65">
              Have a cybersecurity role, application security challenge, or full-stack engineering
              project? Reach out directly via WhatsApp, email, or LinkedIn.
            </p>

            {/* Friendly Rounded White Channel Cards */}
            <div className="mt-8 space-y-3.5">
              <a
                href="https://wa.me/94701013834"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#111111]/10 bg-white p-4 shadow-[0_6px_20px_rgba(0,0,0,0.025)] transition-all hover:-translate-y-0.5 hover:border-[#10b981]/50 hover:shadow-md"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#111111]/45">
                      WHATSAPP CONNECT
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#111111]">+94 70 101 3834</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#111111]/35 transition-transform group-hover:translate-x-1 group-hover:text-[#10b981]" />
              </a>

              <div className="flex items-center justify-between rounded-xl border border-[#111111]/10 bg-white p-4 shadow-[0_6px_20px_rgba(0,0,0,0.025)]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#111111]/[0.05] text-[#111111]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#111111]/45">
                      DIRECT DESK
                    </p>
                    <a
                      href={`mailto:${primaryEmail}`}
                      className="mt-0.5 block truncate text-sm font-bold text-[#111111] hover:text-[#ff6b35]"
                    >
                      {primaryEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#111111]/12 bg-[#fafaf8] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-[#111111] hover:border-[#111111]/30"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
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
                  className="flex items-center gap-2.5 rounded-xl border border-[#111111]/10 bg-white p-3.5 text-xs font-bold text-[#111111] transition-colors hover:border-[#0ea5e9]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                  <span>LinkedIn ↗</span>
                </a>
                <a
                  href="https://github.com/gunarathnayenuka-coder"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[#111111]/10 bg-white p-3.5 text-xs font-bold text-[#111111] transition-colors hover:border-[#ff6b35]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#111111]" />
                  <span>GitHub ↗</span>
                </a>
              </div>
            </div>

            {/* Work Arrangement Pills */}
            <div className="mt-8">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.28em] uppercase text-[#111111]/45">
                WORK ARRANGEMENT AVAILABILITY
              </p>
              <div className="flex flex-wrap gap-2">
                {WORK_MODES.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-md border border-[#111111]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111]/80 shadow-2xs"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Elevated Soft Rounded White Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48 }}
            className="min-w-0 rounded-2xl border border-[#111111]/10 bg-white/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.045)] backdrop-blur-md sm:p-10 lg:col-span-7"
          >
            <p className="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#111111]/55">
              WHAT ARE YOU LOOKING TO DISCUSS?
            </p>
            <div className="mb-6 flex flex-wrap gap-2">
              {INQUIRY_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#111111]/12 bg-[#111111]/[0.03] text-[#111111]/75 hover:border-[#111111]/30'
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
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#111111]/60"
                  >
                    YOUR NAME <span className="text-[#e63946]">*</span>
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
                    className="w-full rounded-lg border border-[#111111]/15 bg-[#fafaf8] px-4 py-3 text-sm text-[#111111] placeholder:text-[#111111]/35 transition-colors focus:border-[#ff6b35] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#e63946]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#111111]/60"
                  >
                    EMAIL ADDRESS <span className="text-[#e63946]">*</span>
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
                    className="w-full rounded-lg border border-[#111111]/15 bg-[#fafaf8] px-4 py-3 text-sm text-[#111111] placeholder:text-[#111111]/35 transition-colors focus:border-[#ff6b35] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#e63946]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#111111]/60"
                >
                  SUBJECT (OPTIONAL)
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
                  className="w-full rounded-lg border border-[#111111]/15 bg-[#fafaf8] px-4 py-3 text-sm text-[#111111] placeholder:text-[#111111]/35 transition-colors focus:border-[#ff6b35] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#111111]/60"
                >
                  PROJECT DETAILS / MESSAGE <span className="text-[#e63946]">*</span>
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
                  placeholder="Tell me about the role, security scope, timeline, or requirements..."
                  className="w-full resize-y rounded-lg border border-[#111111]/15 bg-[#fafaf8] px-4 py-3 text-sm text-[#111111] placeholder:text-[#111111]/35 transition-colors focus:border-[#ff6b35] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#e63946]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex min-h-[50px] items-center gap-2.5 rounded-lg bg-[#111111] px-7 py-3.5 text-[11px] font-bold tracking-[0.26em] uppercase text-white transition-colors hover:bg-[#10b981]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  Send via WhatsApp →
                </button>

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-lg border border-[#111111]/20 bg-[#fafaf8] px-6 py-3.5 text-[11px] font-bold tracking-[0.24em] uppercase text-[#111111] transition-colors hover:border-[#ff6b35] hover:bg-[#ff6b35] hover:text-white"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Email Draft
                </button>
              </div>

              {mailtoPrepared && (
                <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs text-emerald-800">
                  Pre-addressed email draft opened in your mail client ({primaryEmail}).
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
