import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { trackEvent } from '@/lib/analytics';

type BoundedCarouselProps = {
  images: string[];
  alt: string;
};

export default function BoundedCarousel({ images, alt }: BoundedCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(images.length > 1);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return undefined;
    }

    function updateScrollState() {
      const currentTrack = trackRef.current;

      if (!currentTrack) {
        return;
      }

      const nextCanScrollLeft = currentTrack.scrollLeft > 4;
      const nextCanScrollRight = currentTrack.scrollLeft + currentTrack.clientWidth < currentTrack.scrollWidth - 4;

      setCanScrollLeft(nextCanScrollLeft);
      setCanScrollRight(nextCanScrollRight);
    }

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [images.length]);

  function scrollByDirection(direction: 'previous' | 'next') {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const distance = Math.round(track.clientWidth * 0.82);
    const delta = direction === 'previous' ? -distance : distance;

    track.scrollBy({ left: delta, behavior: 'smooth' });
    trackEvent('carousel_interact', { direction });
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByDirection('previous');
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByDirection('next');
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-stone)]">Desliza la galeria</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Ver imagen anterior"
            disabled={!canScrollLeft}
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
            onClick={() => scrollByDirection('previous')}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Ver imagen siguiente"
            disabled={!canScrollRight}
            className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
            onClick={() => scrollByDirection('next')}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Galeria de imagenes del material"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
        onKeyDown={handleKeyDown}
      >
        {images.map((image, index) => (
          <figure key={`${image}-${index}`} className="min-w-[82%] snap-center sm:min-w-[38rem]">
            <img src={image} alt={`${alt} ${index + 1}`} className="aspect-[4/5] w-full rounded-2xl object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
}