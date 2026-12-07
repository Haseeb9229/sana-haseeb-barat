/**
 * Barat invitation configuration — edit this file to update event details.
 */

export const weddingConfig = {
  bride: {
    firstName: 'Sana',
    lastName: 'Rana',
    fullName: 'Sana Daughter of Muhammad Ramzan (Late)',
  },
  groom: {
    firstName: 'Haseeb',
    lastName: 'Ahmed Khan',
    fullName: 'Haseeb Son of Tariq Aziz (Late)',
  },
  monogram: 'S ♥ H',

  event: {
    title: 'Barat',
    label: 'BARAT INVITATION',
    dateISO: '2026-12-18T13:00:00',
    dateDisplay: '18 December 2026',
    dayDisplay: 'Thursday',
    fullDateDisplay: 'Thursday, 18 December 2026',
    timingLabel: 'Lunch',
    timeDisplay: 'Lunch Time',
    startTime: '13:00',
    endTime: '16:00',
    timeZone: 'Asia/Karachi',
  },

  venue: {
    name: 'Daffodils Marquee',
    addressLine: 'Block FTC, 7, opposite Expo Center Road, Johar Town, Lahore, 54000',
    cityLine: 'Lahore, Pakistan',
    mapsUrl: 'https://maps.app.goo.gl/UqTwGjEowUb5MnBWA',
  },

  /** WhatsApp RSVP — digits only with country code. */
  whatsappNumber: '923070752398',

  music: {
    src: 'audio/leberch-invitation-wedding-375839.mp3',
    enabled: true,
    loop: true,
    volume: 0.4,
  },

  seo: {
    title: 'Sana & Haseeb — Barat Invitation',
    description:
      'You are cordially invited to the Barat of Sana Rana and Haseeb Ahmed Khan — Thursday, 18 December 2026 at Daffodils Marquee, Lahore.',
    siteName: 'Sana & Haseeb Barat',
  },

  share: {
    title: 'Sana & Haseeb — Barat Invitation',
    text: 'You are invited to the Barat of Sana Rana & Haseeb Ahmed Khan on Thursday, 18 December 2026 at Daffodils Marquee, Lahore.',
  },
} as const;

export type WeddingConfig = typeof weddingConfig;

export const isRsvpEnabled = Boolean(weddingConfig.whatsappNumber.trim());
