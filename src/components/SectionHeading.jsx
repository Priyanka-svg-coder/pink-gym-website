import { motion } from 'framer-motion'

// Shared centered heading used by every section, so they all match.
//   eyebrow: small pill label above the heading
//   title / accent: heading text; accent is shown in pink italic
//   dark: light text for dark sections
export default function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  accent,
  description,
  dark = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mx-auto max-w-2xl text-center ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2
          text-xs font-bold tracking-[0.15em] sm:text-[13px] ${
            dark ? 'bg-white/10 text-[#F9A8D4]' : 'bg-[var(--tint)] text-[var(--eyebrow)]'
          }`}
        >
          {Icon && <Icon size={15} />}
          {eyebrow}
        </span>
      )}

      <h2
        className={`font-script mt-4 text-balance text-[30px] font-bold leading-[1.15]
        sm:text-[40px] lg:text-[48px] ${dark ? 'text-white' : 'text-[var(--heading)]'}`}
      >
        {title}{' '}
        {accent && (
          <span className={`italic ${dark ? 'text-[#EC4899]' : 'text-[#EC4899]'}`}>
            {accent}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mx-auto mt-4 max-w-xl text-[15px] leading-7 sm:text-base ${
            dark ? 'text-white/65' : 'text-[var(--body)]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
