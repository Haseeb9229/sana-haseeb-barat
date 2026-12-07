import { AnimatePresence, motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { MandalaBurst } from './MandalaBurst';

interface OpeningSealProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningSeal({ isOpen, onOpen }: OpeningSealProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden plum-panel px-5"
          initial={{ opacity: 1 }}
          exit={
            reduced
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.08, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }
          }
          role="dialog"
          aria-modal="true"
          aria-labelledby="barat-open-title"
        >
          <MandalaBurst className="-left-24 -top-24 h-72 w-72" />
          <MandalaBurst className="-right-28 -bottom-20 h-80 w-80" />

          <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
            <motion.p
              className="label-caps text-lilac"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              An Auspicious Celebration
            </motion.p>

            <motion.h2
              id="barat-open-title"
              className="mt-5 font-script text-5xl text-beige sm:text-6xl"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              Barat Invitation
            </motion.h2>

            <motion.div
              className="relative my-10 flex h-36 w-36 items-center justify-center rounded-full beige-card ornate-ring"
              initial={reduced ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.28, duration: 0.7 }}
              aria-hidden="true"
            >
              <div className="absolute inset-3 rounded-full border border-orchid/25" />
              <span className="font-display text-lg tracking-[0.2em] text-plum">
                {weddingConfig.monogram}
              </span>
            </motion.div>

            <motion.button
              type="button"
              onClick={onOpen}
              className="btn-plum min-w-[13rem]"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
            >
              Reveal Invitation
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
