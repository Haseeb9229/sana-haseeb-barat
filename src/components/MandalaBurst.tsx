import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/** Decorative rotating mandala ring — distinct from the reception florals. */
export function MandalaBurst({ className = '' }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.svg
      className={`pointer-events-none absolute opacity-30 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      animate={reduced ? undefined : { rotate: 360 }}
      transition={reduced ? undefined : { duration: 80, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="100" cy="100" r="78" stroke="#C9AED4" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="62" stroke="#7A458F" strokeWidth="0.7" opacity="0.8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 40;
        const y1 = 100 + Math.sin(angle) * 40;
        const x2 = 100 + Math.cos(angle) * 90;
        const y2 = 100 + Math.sin(angle) * 90;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C9AED4" strokeWidth="0.7" />
            <circle cx={x2} cy={y2} r="2.2" fill="#7A458F" opacity="0.7" />
          </g>
        );
      })}
      <circle cx="100" cy="100" r="18" stroke="#C9AED4" strokeWidth="1" />
    </motion.svg>
  );
}
