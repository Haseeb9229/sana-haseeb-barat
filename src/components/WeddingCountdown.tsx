import { motion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding';
import { useCountdown } from '@/hooks/useCountdown';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function WeddingCountdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(
    weddingConfig.event.dateISO,
  );

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <section id="countdown" className="bg-plum-deep px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="label-caps text-lilac">The Day Approaches</p>
        <h2 className="mt-4 font-display text-3xl tracking-[0.12em] text-beige sm:text-4xl">
          Countdown
        </h2>

        {isPast ? (
          <p className="mt-10 font-script text-4xl text-lilac">The celebration has begun</p>
        ) : (
          <div
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
            role="timer"
            aria-live="polite"
            aria-atomic="true"
            aria-label="Countdown to the Barat"
          >
            {units.map((unit, index) => (
              <motion.div
                key={unit.label}
                className="mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-full border border-lilac/35 bg-plum/60 shadow-[inset_0_0_0_6px_rgba(36,18,47,0.35)] sm:h-32 sm:w-32"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <span className="font-display text-3xl tabular-nums text-beige sm:text-4xl">
                  {unit.label === 'Days' ? unit.value : pad(unit.value)}
                </span>
                <span className="mt-1 label-caps text-[0.55rem] text-lilac">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
