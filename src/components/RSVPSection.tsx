import { useState } from 'react';
import type { FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { isRsvpEnabled } from '@/config/wedding';
import { buildWhatsAppRsvpUrl } from '@/utils/whatsapp';

type Attendance = 'yes' | 'no' | 'maybe';

export function RSVPSection() {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [attending, setAttending] = useState<Attendance>('yes');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isRsvpEnabled) return;
    const url = buildWhatsAppRsvpUrl({
      guestName: guestName.trim(),
      guestCount,
      attending,
    });
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="bg-plum px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-xl beige-card px-6 py-12 sm:px-10">
        <div className="text-center">
          <p className="label-caps text-orchid">Kindly Respond</p>
          <h2 className="mt-4 font-display text-3xl tracking-[0.12em] text-plum">RSVP</h2>
          <p className="mx-auto mt-4 max-w-md font-serif text-sm italic text-ink/70 sm:text-base">
            We would be delighted to celebrate our Barat with you.
          </p>
        </div>

        {!isRsvpEnabled ? (
          <p className="mt-8 text-center font-serif text-ink/70" role="status">
            RSVP opens once a WhatsApp number is configured.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block label-caps text-orchid/80">Guest Name</span>
              <input
                required
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="field-input"
                placeholder="Your full name"
                autoComplete="name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block label-caps text-orchid/80">Number of Guests</span>
              <input
                required
                type="number"
                min={1}
                max={20}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="field-input"
              />
            </label>

            <fieldset>
              <legend className="mb-3 label-caps text-orchid/80">Will you attend?</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    { value: 'yes', label: 'Accept' },
                    { value: 'no', label: 'Decline' },
                    { value: 'maybe', label: 'Maybe' },
                  ] as const
                ).map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer border px-3 py-3 text-center font-serif text-sm transition ${
                      attending === option.value
                        ? 'border-plum bg-plum text-beige'
                        : 'border-orchid/25 bg-mist text-ink/75 hover:border-orchid/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attending === option.value}
                      onChange={() => setAttending(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="btn-plum w-full">
              <MessageCircle className="h-4 w-4 text-lilac" aria-hidden="true" />
              Send via WhatsApp
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
