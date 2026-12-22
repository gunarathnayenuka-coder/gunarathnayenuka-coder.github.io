import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-3xl md:mb-16"
    >
      <div className="mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase text-emerald-400">
        <span className="inline-flex h-6 items-center border border-emerald-500/30 bg-emerald-500/10 px-2 text-[11px] font-semibold text-emerald-300">
          {index}
        </span>
        <span className="h-px w-6 bg-emerald-500/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
