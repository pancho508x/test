import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

import { trackEvent } from '@/lib/analytics';

type VideoPlayerProps = {
  src: string;
  poster?: string;
  alt: string;
};

export default function VideoPlayer({ src, poster, alt }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [saveData, setSaveData] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      if (connection && 'saveData' in connection) {
        setSaveData(connection.saveData);
      }
    }
  }, []);

  function handlePlay() {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      trackEvent('video_play', { video: src, save_data: saveData });
    }
  }

  function togglePlayback() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      video.play();
      trackEvent('video_play', { video: src, save_data: saveData });
      setIsPlaying(true);
      return;
    }

    video.pause();
    setIsPlaying(false);
  }

  const showPlayButton = saveData || !isPlaying;

  return (
    <figure className="relative overflow-hidden rounded-3xl bg-[color:var(--color-charcoal)]">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="aspect-video w-full object-cover"
        autoPlay={!saveData}
        muted
        preload="metadata"
        controls={false}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label={alt}
      />
      {showPlayButton ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[color:rgba(30,27,24,0.48)] backdrop-blur-sm">
          <button
            type="button"
            onClick={handlePlay}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handlePlay();
              }
            }}
            aria-label={`Reproducir: ${alt}`}
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-whatsapp)] p-4 text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            <Play size={32} fill="white" aria-hidden="true" />
          </button>
        </div>
      ) : null}
      {!showPlayButton ? (
        <button
          type="button"
          aria-label={`Pausar o reanudar: ${alt}`}
          className="absolute right-4 top-4 rounded-full bg-[color:rgba(30,27,24,0.72)] px-3 py-2 text-xs text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          onClick={togglePlayback}
        >
          {isPlaying ? 'Pausar' : 'Reanudar'}
        </button>
      ) : null}
      {saveData ? (
        <p className="absolute bottom-0 left-0 right-0 bg-[color:rgba(30,27,24,0.88)] px-4 py-2 text-xs text-white">
          Guardando datos: haz clic para reproducir
        </p>
      ) : null}
    </figure>
  );
}
