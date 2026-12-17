import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/gallery.css';

export const GALLERY_PHOTOS = [
  {
    id: 'factory-01',
    webp: '/images/gallery/factory-01.webp',
    fallback: '/images/gallery/factory-01.jpg',
    width: 1024,
    height: 768,
    alt: 'Ashoka Power Looms machining workshop and drilling bay',
  },
  {
    id: 'factory-02',
    webp: '/images/gallery/factory-02.webp',
    fallback: '/images/gallery/factory-02.jpg',
    width: 1024,
    height: 768,
    alt: 'Ashoka Power Looms heavy frame machining floor with side frames',
  },
  {
    id: 'factory-03',
    webp: '/images/gallery/factory-03.webp',
    fallback: '/images/gallery/factory-03.jpg',
    width: 1024,
    height: 843,
    alt: 'Ashoka Power Looms LMW LL20T L7 CNC turning center',
  },
  {
    id: 'factory-04',
    webp: '/images/gallery/factory-04.webp',
    fallback: '/images/gallery/factory-04.jpg',
    width: 1024,
    height: 768,
    alt: 'Ashoka Power Looms CNC laser cutting and hydraulic press brake facility',
  },
  {
    id: 'factory-05',
    webp: '/images/gallery/factory-05.webp',
    fallback: '/images/gallery/factory-05.jpg',
    width: 1024,
    height: 683,
    alt: 'Ashoka Power Looms finished green Shuttle Power Loom assembly',
  },
  {
    id: 'factory-06',
    webp: '/images/gallery/factory-06.webp',
    fallback: '/images/gallery/factory-06.jpg',
    width: 682,
    height: 1024,
    alt: 'Ashoka Power Looms complete Rapier Loom and Electronic Jacquard setup',
  },
  {
    id: 'factory-07',
    webp: '/images/gallery/factory-07.webp',
    fallback: '/images/gallery/factory-07.jpg',
    width: 1024,
    height: 933,
    alt: 'Ashoka Power Looms High-Speed Cam-Type Electronic Jacquard head unit',
  },
];

const SLIDE_COUNT = GALLERY_PHOTOS.length;
const AUTO_INTERVAL_MS = 2000;
const SWIPE_THRESHOLD_PX = 40;

// Cloned-ends track for seamless right-to-left infinite looping:
// [clone(7), 1, 2, 3, 4, 5, 6, 7, clone(1)]
const TRACK_SLIDES = [
  { ...GALLERY_PHOTOS[SLIDE_COUNT - 1], trackKey: 'clone-start', isClone: true },
  ...GALLERY_PHOTOS.map((item) => ({ ...item, trackKey: item.id, isClone: false })),
  { ...GALLERY_PHOTOS[0], trackKey: 'clone-end', isClone: true },
];

export default function GalleryPage() {
  // trackIndex 1..7 map to real slides 0..6; 0 = clone of 7; 8 = clone of 1
  const [trackIndex, setTrackIndex] = useState(1);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const preloadedRef = useRef(new Set([GALLERY_PHOTOS[0].webp]));
  const isSnappingRef = useRef(false);

  const activeSlideIndex =
    trackIndex === 0
      ? SLIDE_COUNT - 1
      : trackIndex === SLIDE_COUNT + 1
        ? 0
        : trackIndex - 1;

  // Track prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  // Preload next and previous photographs for instant smooth transitions
  useEffect(() => {
    const indicesToPreload = [
      (activeSlideIndex + 1) % SLIDE_COUNT,
      (activeSlideIndex + 2) % SLIDE_COUNT,
      (activeSlideIndex - 1 + SLIDE_COUNT) % SLIDE_COUNT,
    ];
    indicesToPreload.forEach((idx) => {
      const url = GALLERY_PHOTOS[idx].webp;
      if (!preloadedRef.current.has(url)) {
        preloadedRef.current.add(url);
        const img = new window.Image();
        img.src = url;
      }
    });
  }, [activeSlideIndex]);

  const snapFromCloneIfNeeded = useCallback((currentTrackIdx) => {
    if (currentTrackIdx === SLIDE_COUNT + 1) {
      isSnappingRef.current = true;
      setAnimateTrack(false);
      setTrackIndex(1);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimateTrack(true);
          isSnappingRef.current = false;
        });
      });
    } else if (currentTrackIdx === 0) {
      isSnappingRef.current = true;
      setAnimateTrack(false);
      setTrackIndex(SLIDE_COUNT);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setAnimateTrack(true);
          isSnappingRef.current = false;
        });
      });
    }
  }, []);

  const goNext = useCallback(
    (isManual = false) => {
      if (isSnappingRef.current) return;
      if (isManual) setTimerEpoch((n) => n + 1);

      setTrackIndex((prev) => {
        if (reducedMotion) {
          return prev >= SLIDE_COUNT ? 1 : prev + 1;
        }
        if (prev >= SLIDE_COUNT + 1) return 1;
        setAnimateTrack(true);
        return prev + 1;
      });
    },
    [reducedMotion]
  );

  const goPrev = useCallback(
    (isManual = false) => {
      if (isSnappingRef.current) return;
      if (isManual) setTimerEpoch((n) => n + 1);

      setTrackIndex((prev) => {
        if (reducedMotion) {
          return prev <= 1 ? SLIDE_COUNT : prev - 1;
        }
        if (prev <= 0) return SLIDE_COUNT;
        setAnimateTrack(true);
        return prev - 1;
      });
    },
    [reducedMotion]
  );

  const goToSlide = useCallback(
    (slideZeroIndex) => {
      if (isSnappingRef.current) return;
      setTimerEpoch((n) => n + 1);
      setAnimateTrack(!reducedMotion);
      setTrackIndex(slideZeroIndex + 1);
    },
    [reducedMotion]
  );

  // Single 2-second automatic timer — cleaned up on unmount and reset on manual control
  useEffect(() => {
    if (reducedMotion) return undefined;
    // Wait until a clone snap settles before scheduling the next advance
    if (trackIndex === 0 || trackIndex === SLIDE_COUNT + 1) return undefined;

    const timerId = window.setTimeout(() => {
      goNext(false);
    }, AUTO_INTERVAL_MS);

    return () => window.clearTimeout(timerId);
  }, [trackIndex, timerEpoch, reducedMotion, goNext]);

  // Safety fallback snap if transitionend does not fire (e.g. backgrounded tab)
  useEffect(() => {
    if (trackIndex !== 0 && trackIndex !== SLIDE_COUNT + 1) return undefined;
    const fallbackId = window.setTimeout(() => {
      snapFromCloneIfNeeded(trackIndex);
    }, 680);
    return () => window.clearTimeout(fallbackId);
  }, [trackIndex, snapFromCloneIfNeeded]);

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== 'transform') return;
    snapFromCloneIfNeeded(trackIndex);
  };

  // Touch swipe handlers for mobile
  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      active: true,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current.active || event.changedTouches.length === 0) {
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current.active = false;

    // Require clear horizontal swipe (ignore vertical scroll)
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
      return;
    }

    if (dx < 0) {
      goNext(true);
    } else {
      goPrev(true);
    }
  };

  return (
    <div className="gallery-page">
      {/* Page Header Matching Website Brand Identity */}
      <section className="corp-page-hero" aria-labelledby="gallery-heading">
        <div className="corp-container corp-page-hero__inner">
          <span className="corp-eyebrow corp-eyebrow--gold">
            In-House Facilities &amp; Machinery
          </span>
          <h1 id="gallery-heading" className="corp-page-hero__title">
            Our Manufacturing{' '}
            <span className="corp-page-hero__gold">Gallery</span>
          </h1>
          <p className="corp-page-hero__sub">
            Explore our manufacturing facilities, advanced machinery and
            in-house production capabilities.
          </p>
        </div>
      </section>

      {/* Main Slideshow Section */}
      <section
        className="gallery-section"
        aria-label="Ashoka Power Looms Factory Photographs Slideshow"
      >
        <div className="corp-container gallery-container">
          <div className="gallery-card">
            <div
              className="gallery-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="region"
              aria-roledescription="carousel"
              aria-label="Factory photographs"
            >
              <div
                className={`gallery-track ${
                  animateTrack && !reducedMotion ? 'is-animated' : ''
                }`}
                style={{
                  transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
                }}
                onTransitionEnd={handleTrackTransitionEnd}
              >
                {TRACK_SLIDES.map((photo, slotIdx) => {
                  const isEager = slotIdx <= 2 || slotIdx === TRACK_SLIDES.length - 1;
                  return (
                    <div
                      key={photo.trackKey}
                      className="gallery-slide"
                      aria-hidden={slotIdx !== trackIndex}
                    >
                      <picture className="gallery-picture">
                        <source srcSet={photo.webp} type="image/webp" />
                        <img
                          src={photo.fallback}
                          alt={photo.isClone ? '' : photo.alt}
                          width={photo.width}
                          height={photo.height}
                          className="gallery-img"
                          loading={isEager ? 'eager' : 'lazy'}
                          fetchPriority={slotIdx === 1 ? 'high' : undefined}
                          decoding="async"
                          draggable={false}
                        />
                      </picture>
                    </div>
                  );
                })}
              </div>

              {/* Desktop / Tablet Previous & Next Arrow Controls */}
              <button
                type="button"
                className="gallery-arrow gallery-arrow--prev"
                onClick={() => goPrev(true)}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={22} strokeWidth={2.4} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="gallery-arrow gallery-arrow--next"
                onClick={() => goNext(true)}
                aria-label="Next photograph"
              >
                <ChevronRight size={22} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </div>

            {/* 7 Slide Indicator Dots */}
            <div
              className="gallery-controls"
              role="tablist"
              aria-label="Choose factory photograph"
            >
              {GALLERY_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Photograph ${idx + 1} of ${SLIDE_COUNT}`}
                    className={`gallery-dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => goToSlide(idx)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
