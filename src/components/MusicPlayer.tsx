import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { weddingConfig } from '@/config/wedding';
import { assetUrl } from '@/utils/assetUrl';

interface MusicPlayerProps {
  canStart: boolean;
}

export function MusicPlayer({ canStart }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const attemptedAutoplay = useRef(false);

  useEffect(() => {
    if (!weddingConfig.music.enabled) return;

    const audio = new Audio();
    audio.src = assetUrl(weddingConfig.music.src);
    audio.loop = weddingConfig.music.loop;
    audio.volume = weddingConfig.music.volume;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onError = () => setAvailable(false);
    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('error', onError);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.pause();
      audio.removeEventListener('error', onError);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!canStart || !available || attemptedAutoplay.current) return;
    attemptedAutoplay.current = true;
    void audioRef.current?.play().catch(() => setIsPlaying(false));
  }, [canStart, available]);

  if (!weddingConfig.music.enabled || !available) return null;

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="btn-beige fixed bottom-5 right-5 z-40"
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
    >
      <Volume2 className="h-3.5 w-3.5 text-lilac" aria-hidden="true" />
      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      <span>{isPlaying ? 'Pause' : 'Music'}</span>
    </button>
  );
}
