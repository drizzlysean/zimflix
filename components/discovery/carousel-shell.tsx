'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Shared horizontal carousel engine used by every discovery rail.
 * Native overflow provides touch/swipe; the arrows add desktop and keyboard
 * control. Movement respects the saved reduced-motion preference.
 */
export function CarouselShell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const update = useCallback(() => {
    const element = trackRef.current;
    if (!element) return;
    setCanScrollLeft(element.scrollLeft > 4);
    setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const element = trackRef.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [update]);

  const scroll = (direction: -1 | 1) => {
    const element = trackRef.current;
    if (!element) return;
    const reduced =
      document.documentElement.dataset.reducedMotion === 'true' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({
      left: direction * Math.max(260, element.clientWidth * 0.75),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={`discovery-carousel ${className ?? ''}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="discovery-viewport">
        <ul
          className="discovery-track"
          id={trackId}
          ref={trackRef}
          onScroll={update}
          tabIndex={0}
          aria-label={`${label} carousel`}
        >
          {children}
        </ul>
        <button
          type="button"
          className="discovery-arrow discovery-arrow-left"
          onClick={() => scroll(-1)}
          disabled={!canScrollLeft}
          aria-label={`Scroll ${label} left`}
          aria-controls={trackId}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="discovery-arrow discovery-arrow-right"
          onClick={() => scroll(1)}
          disabled={!canScrollRight}
          aria-label={`Scroll ${label} right`}
          aria-controls={trackId}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
