import { useCallback, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Navigation } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';

export function VenueSection() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const { venue } = weddingConfig;

  const downloadQR = useCallback(() => {
    const canvas = canvasWrapRef.current?.querySelector('canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = 'daffodils-marquee-barat-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <section id="venue" className="bg-plum-deep px-5 py-16 sm:py-20">
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        <div className="beige-card flex flex-col justify-center px-6 py-10 text-center sm:px-10">
          <p className="label-caps text-orchid">Venue</p>
          <h2 className="mt-4 font-display text-3xl tracking-[0.08em] text-plum">
            {venue.name}
          </h2>
          <p className="mt-4 font-serif text-sm leading-relaxed text-ink/75 sm:text-base">
            {venue.addressLine}
          </p>
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-plum mt-8 self-center"
          >
            <Navigation className="h-4 w-4 text-lilac" aria-hidden="true" />
            Get Directions
          </a>
        </div>

        <div className="beige-card px-6 py-10 text-center sm:px-10">
          <p className="label-caps text-orchid">Scan for Directions</p>
          <p className="mx-auto mt-4 max-w-xs font-serif text-sm italic text-ink/70">
            Open Google Maps with your phone camera.
          </p>

          <div
            ref={canvasWrapRef}
            className="mx-auto mt-8 inline-block border border-orchid/20 bg-mist p-4"
          >
            <QRCodeCanvas
              value={venue.mapsUrl}
              size={190}
              level="M"
              includeMargin={false}
              bgColor="#FAF6F0"
              fgColor="#3B1D4A"
              title="QR code linking to Daffodils Marquee on Google Maps"
            />
          </div>

          <p className="mt-4 break-all font-serif text-[0.6rem] text-ink/45">
            {venue.mapsUrl}
          </p>

          <button type="button" onClick={downloadQR} className="btn-plum mt-7">
            <Download className="h-4 w-4 text-lilac" aria-hidden="true" />
            Download QR
          </button>
        </div>
      </div>
    </section>
  );
}
