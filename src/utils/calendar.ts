import { weddingConfig } from '@/config/wedding';

function formatICSDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
    `T${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  );
}

function escapeICS(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function buildICSContent(): string {
  const { bride, groom, event, venue } = weddingConfig;
  const start = new Date(event.dateISO);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const uid = `barat-${bride.firstName}-${groom.firstName}-2026-12-18`
    .toLowerCase()
    .replace(/\s+/g, '-');
  const summary = `${bride.fullName} & ${groom.fullName} — ${event.title}`;
  const description = [
    event.title,
    event.fullDateDisplay,
    event.timeDisplay,
    venue.name,
    venue.addressLine,
    venue.mapsUrl,
  ].join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SanaHaseebBarat//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@barat-invitation`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART;TZID=${event.timeZone}:${formatICSDate(start)}`,
    `DTEND;TZID=${event.timeZone}:${formatICSDate(end)}`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${escapeICS(`${venue.name}, ${venue.addressLine}`)}`,
    `URL:${venue.mapsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICS(): void {
  const blob = new Blob([buildICSContent()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sana-haseeb-barat.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
