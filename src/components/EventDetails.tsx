import { CalendarPlus } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { downloadICS } from '@/utils/calendar';

export function EventDetails() {
  const { event, venue } = weddingConfig;

  return (
    <section id="details" className="bg-plum px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-xl beige-card relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-4 border border-orchid/20" aria-hidden="true" />

        <p className="label-caps text-orchid">{event.label}</p>

        <div className="mx-auto my-7 h-px w-20 bg-orchid/40" />

        <h2 className="font-display text-2xl tracking-[0.08em] text-plum sm:text-3xl">
          {event.fullDateDisplay}
        </h2>

        <p className="mt-8 font-script text-5xl text-orchid"> {event.timingLabel} </p>
        <p className="mt-2 font-serif text-lg text-ink/80">{event.timeDisplay}</p>

        <div className="mx-auto my-8 h-px w-20 bg-orchid/40" />

        <h3 className="font-display text-xl tracking-[0.18em] text-plum sm:text-2xl">
          {venue.name.toUpperCase()}
        </h3>
        <p className="mt-3 font-serif text-sm leading-relaxed text-ink/75 sm:text-base">
          {venue.addressLine}
        </p>

        <button type="button" onClick={downloadICS} className="btn-plum mt-10">
          <CalendarPlus className="h-4 w-4 text-lilac" aria-hidden="true" />
          Add to Calendar
        </button>
      </div>
    </section>
  );
}
