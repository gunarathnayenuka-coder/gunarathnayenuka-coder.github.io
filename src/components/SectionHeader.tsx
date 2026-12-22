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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl md:mb-14"
    >
      <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-[#00E5FF]/35 bg-[#042442]/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#7DF9FF] shadow-[0_0_20px_-6px_rgba(0,229,255,0.45)]">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#00E5FF] to-[#0077FF] text-[10px] font-extrabold text-[#021428]">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
        {title}
      </h2>

      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-sky-100/75 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
