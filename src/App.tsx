import { useCallback, useEffect, useState } from 'react';
import { OpeningSeal } from '@/components/OpeningSeal';
import { HeroSection } from '@/components/HeroSection';
import { WeddingCountdown } from '@/components/WeddingCountdown';
import { EventDetails } from '@/components/EventDetails';
import { VenueSection } from '@/components/VenueSection';
import { RSVPSection } from '@/components/RSVPSection';
import { MusicPlayer } from '@/components/MusicPlayer';
import { Footer } from '@/components/Footer';

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (opened) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setOpened(true);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.getElementById('main-content')?.scrollIntoView({
        block: 'start',
        behavior: 'auto',
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-plum-deep">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-beige focus:px-4 focus:py-2 focus:text-plum"
      >
        Skip to invitation
      </a>

      <OpeningSeal isOpen={opened} onOpen={handleOpen} />

      <main
        id="main-content"
        className={`transition-opacity duration-700 ${
          opened ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!opened}
      >
        <HeroSection />
        <WeddingCountdown />
        <EventDetails />
        <VenueSection />
        <RSVPSection />
        <Footer />
      </main>

      <MusicPlayer canStart={opened} />
    </div>
  );
}
