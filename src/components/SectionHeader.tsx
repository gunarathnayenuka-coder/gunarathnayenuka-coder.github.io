import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlightWord?: string;
  description?: string;
  dark?: boolean;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlightWord,
  description,
  dark = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-4xl md:mb-16"
    >
      <div
        className={`mb-5 flex items-center gap-3.5 font-mono text-[11px] font-medium tracking-[0.35em] uppercase ${
          dark ? 'text-white/50' : 'text-[#111111]/45'
        }`}
      >
        <span>{index}</span>
        <span
          className={`h-px w-8 ${dark ? 'bg-white/25' : 'bg-[#111111]/25'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`font-display text-4xl font-black tracking-[-0.045em] uppercase sm:text-6xl lg:text-[4.5rem] lg:leading-[0.94] ${
          dark ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {title}{' '}
        {highlightWord && <span className="text-[#ff6b35]">{highlightWord}</span>}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-[17px] ${
            dark ? 'text-white/65' : 'text-[#111111]/65'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
