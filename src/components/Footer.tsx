import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { shareInvitation } from '@/utils/share';

export function Footer() {
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared'>('idle');
  const { bride, groom, event } = weddingConfig;

  const handleShare = async () => {
    const result = await shareInvitation();
    if (result === 'copied' || result === 'shared') {
      setShareStatus(result);
      window.setTimeout(() => setShareStatus('idle'), 2200);
    }
  };

  return (
    <footer className="bg-plum-deep px-5 pb-20 pt-12 text-center">
      <p className="font-script text-4xl text-lilac sm:text-5xl">
        {bride.firstName} & {groom.firstName}
      </p>
      <p className="mt-3 label-caps text-beige/70">{event.fullDateDisplay}</p>
      <p className="mt-2 font-serif text-sm text-beige/55">Barat · Daffodils Marquee, Lahore</p>

      <button type="button" onClick={handleShare} className="btn-beige mt-9">
        {shareStatus === 'idle' ? (
          <Share2 className="h-4 w-4 text-lilac" aria-hidden="true" />
        ) : (
          <Check className="h-4 w-4 text-lilac" aria-hidden="true" />
        )}
        {shareStatus === 'copied'
          ? 'Link Copied'
          : shareStatus === 'shared'
            ? 'Shared'
            : 'Share Invitation'}
      </button>

      <p className="mt-12 font-serif text-sm italic text-beige/45">
        Your presence will make our day complete.
      </p>
    </footer>
  );
}
