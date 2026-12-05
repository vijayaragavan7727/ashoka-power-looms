import React, { useEffect, useRef, useState } from 'react';
import {
  Gem,
  Settings,
  Headset,
  Zap,
  BarChart3,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import Header from '../components/Header';
import '../styles/manufacturing-focus.css';

const MANUFACTURING_FLOOR_IMG = '/images/ashoka-manufacturing-floor.png';

const FOCUS_FEATURES = [
  {
    id: 'quality-looms',
    title: 'Quality Looms',
    lines: ['Quality', 'Looms'],
    Icon: Gem,
  },
  {
    id: 'advanced-technology',
    title: 'Advanced Technology',
    lines: ['Advanced', 'Technology'],
    Icon: Settings,
  },
  {
    id: 'reliable-support',
    title: 'Reliable Support',
    lines: ['Reliable', 'Support'],
    Icon: Headset,
  },
  {
    id: 'fast-reed-systems',
    title: 'Fast Reed Systems',
    lines: ['Fast Reed', 'Systems'],
    Icon: Zap,
  },
  {
    id: 'high-production-efficiency',
    title: 'High Production Efficiency',
    lines: ['High Production', 'Efficiency'],
    Icon: BarChart3,
  },
  {
    id: 'durable-reliable',
    title: 'Durable & Reliable',
    lines: ['Durable &', 'Reliable'],
    Icon: ShieldCheck,
  },
];

export default function ManufacturingFocus({
  onMenuOpen,
  menuOpen,
  onBrandClick,
  onContactClick,
}) {
  const cardsGridRef = useRef(null);
  const floorRef = useRef(null);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [floorVisible, setFloorVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setCardsVisible(true);
      setFloorVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === cardsGridRef.current) {
            setCardsVisible(true);
          }
          if (entry.target === floorRef.current) {
            setFloorVisible(true);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    if (cardsGridRef.current) observer.observe(cardsGridRef.current);
    if (floorRef.current) observer.observe(floorRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="focus-viewport">
      <div className="focus-frame">
        {/* TOP DARK NAVY ATMOSPHERE + HEADER + CENTERED HEADING */}
        <section
          className="focus-hero"
          aria-label="Our Manufacturing Focus Header"
        >
          <div className="focus-hero__backdrop" aria-hidden="true" />

          <Header
            onMenuOpen={onMenuOpen}
            menuOpen={menuOpen}
            onBrandClick={onBrandClick}
          />

          <div className="focus-hero__heading-wrap">
            <h1 className="focus-hero__heading">
              <span className="focus-hero__heading-white">
                Our Manufacturing
              </span>{' '}
              <span className="focus-hero__heading-gold">Focus</span>
            </h1>

            <p className="focus-hero__subtitle">
              Features highlighted by our company.
            </p>
          </div>
        </section>

        {/* WARM CREAM PANEL — SIX FEATURE CARDS + FACTORY PHOTOGRAPH */}
        <main className="focus-body">
          <div className="focus-body__surface" aria-hidden="true" />

          <div className="focus-body__container">
            {/* SIX FEATURE CARDS: 2 COLUMNS x 3 ROWS */}
            <section
              className="focus-cards-section"
              aria-label="Key Manufacturing Features"
            >
              <div
                ref={cardsGridRef}
                className={`focus-cards-grid ${cardsVisible ? 'is-visible' : ''}`}
              >
                {FOCUS_FEATURES.map(({ id, title, lines, Icon }, index) => (
                  <article
                    key={id}
                    className="focus-card"
                    style={{ '--card-index': index }}
                  >
                    <div className="focus-card__icon" aria-hidden="true">
                      <Icon
                        className="focus-card__icon-svg"
                        strokeWidth={2.1}
                      />
                    </div>
                    <h2 className="focus-card__title" aria-label={title}>
                      {lines.map((line) => (
                        <span key={line} className="focus-card__title-line">
                          {line}
                        </span>
                      ))}
                    </h2>
                  </article>
                ))}
              </div>
            </section>

            {/* WIDE LANDSCAPE FACTORY PHOTOGRAPH */}
            <section
              className="focus-floor-section"
              aria-label="Ashoka Power Looms Manufacturing Floor"
            >
              <figure
                ref={floorRef}
                className={`focus-floor__figure ${
                  floorVisible ? 'is-visible' : ''
                }`}
              >
                <img
                  src={MANUFACTURING_FLOOR_IMG}
                  alt="Ashoka Power Looms manufacturing floor with rows of blue and white power looms"
                  className="focus-floor__img"
                  loading="eager"
                  decoding="sync"
                />

                {/* Curved Gold Arch overlapping the lower curve cleanly at every viewport */}
                <div className="focus-floor__arch" aria-hidden="true">
                  <svg
                    className="focus-floor__arch-svg"
                    viewBox="0 0 328 42"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="focusGoldArch"
                        gradientUnits="userSpaceOnUse"
                        x1="0"
                        y1="24"
                        x2="328"
                        y2="24"
                      >
                        <stop offset="0%" stopColor="#9f6d18" stopOpacity="0.85" />
                        <stop offset="22%" stopColor="#d99d29" />
                        <stop offset="50%" stopColor="#fff3aa" />
                        <stop offset="78%" stopColor="#d99d29" />
                        <stop offset="100%" stopColor="#9f6d18" stopOpacity="0.85" />
                      </linearGradient>
                      <radialGradient
                        id="focusArchGlow"
                        cx="50%"
                        cy="26%"
                        r="30%"
                      >
                        <stop offset="0%" stopColor="#fff6bc" stopOpacity="0.7" />
                        <stop offset="55%" stopColor="#eab538" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#eab538" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <ellipse
                      cx="164"
                      cy="12"
                      rx="76"
                      ry="11"
                      fill="url(#focusArchGlow)"
                    />

                    {/* Metallic gold curved arch band */}
                    <path
                      d="M0 37 Q164 -6 328 37 L328 42 L0 42 Z"
                      fill="url(#focusGoldArch)"
                    />

                    {/* Deep navy wave interior beneath gold accent line */}
                    <path
                      d="M0 40 Q164 1 328 40 L328 42 L0 42 Z"
                      fill="#010d20"
                    />
                  </svg>
                </div>
              </figure>
            </section>
          </div>

          {/* Full-width bottom convex gold arch for desktop continuity */}
          <div className="focus-body__desktop-arch" aria-hidden="true">
            <svg
              className="focus-floor__arch-svg"
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="focusDesktopGoldArch"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="36"
                  x2="1440"
                  y2="36"
                >
                  <stop offset="0%" stopColor="#8d5f14" stopOpacity="0.82" />
                  <stop offset="26%" stopColor="#d99d29" />
                  <stop offset="50%" stopColor="#fff3aa" />
                  <stop offset="74%" stopColor="#d99d29" />
                  <stop offset="100%" stopColor="#8d5f14" stopOpacity="0.82" />
                </linearGradient>
              </defs>
              <path
                d="M0 64 Q720 -8 1440 64 L1440 72 L0 72 Z"
                fill="url(#focusDesktopGoldArch)"
              />
              <path
                d="M0 68 Q720 0 1440 68 L1440 72 L0 72 Z"
                fill="#010d20"
              />
            </svg>
          </div>
        </main>

        {/* BOTTOM NAVY & GOLD SECTION + CONTACT US PILL BUTTON */}
        <section
          className="focus-cta-band"
          aria-label="Contact Ashoka Power Looms"
        >
          <div className="focus-cta-band__sheen" aria-hidden="true" />
          <button
            type="button"
            className="focus-contact-btn"
            onClick={onContactClick}
          >
            <span>Contact Us</span>
            <ArrowRight
              className="focus-contact-btn__arrow"
              size={18}
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </button>
        </section>
      </div>
    </div>
  );
}
