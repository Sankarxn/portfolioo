import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  id,
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF8A50]/40 bg-[#FF8A50]/12 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#C94E14] uppercase font-mono ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A50]" aria-hidden="true" />
          {eyebrow}
        </div>
      )}

      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-[#14141A] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
      >
        {title}{' '}
        {highlight && <span className="text-gradient-accent">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#5A5A66] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
