import { motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { MandalaBurst } from './MandalaBurst';

const fade = (delay: number, reduced: boolean) =>
  reduced
    ? { initial: false as const, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

export function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const { bride, groom, event } = weddingConfig;

  return (
    <header className="relative flex min-h-[100svh] items-center justify-center overflow-hidden plum-panel px-5 py-20">
      <MandalaBurst className="left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-25" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <motion.p className="label-caps text-lilac" {...fade(0.05, reduced)}>
          With the blessings of both families
        </motion.p>

        <motion.div
          className="mx-auto my-8 h-px w-24 bg-linear-to-r from-transparent via-lilac to-transparent"
          {...fade(0.15, reduced)}
        />

        <motion.h1
          className="mx-auto max-w-2xl text-balance font-display text-[clamp(1.45rem,4.8vw,2.75rem)] font-medium leading-[1.25] tracking-[0.06em] text-beige"
          {...fade(0.22, reduced)}
        >
          {bride.fullName}
        </motion.h1>

        <motion.p
          className="my-4 font-script text-5xl text-lilac sm:text-6xl"
          {...fade(0.35, reduced)}
          aria-hidden="true"
        >
          weds
        </motion.p>

        <motion.h1
          className="mx-auto max-w-2xl text-balance font-display text-[clamp(1.45rem,4.8vw,2.75rem)] font-medium leading-[1.25] tracking-[0.06em] text-beige"
          {...fade(0.45, reduced)}
        >
          {groom.fullName}
        </motion.h1>

        <motion.div
          className="mx-auto my-8 h-px w-24 bg-linear-to-r from-transparent via-lilac to-transparent"
          {...fade(0.55, reduced)}
        />

        <motion.p
          className="mx-auto max-w-md font-serif text-base italic leading-relaxed text-beige/85 sm:text-lg"
          {...fade(0.62, reduced)}
        >
          Request the honour of your presence at their Barat celebration.
        </motion.p>

        <motion.p className="mt-9 label-caps text-lilac" {...fade(0.75, reduced)}>
          {event.dayDisplay} · {event.dateDisplay}
        </motion.p>
      </div>
    </header>
  );
}
