import React from 'react';
import Header from '../components/Header';
import '../styles/about.css';

const ABOUT_HERO_BG = '/images/ashoka-about-hero-bg-clean.png';
const ABOUT_FACTORY_IMG = '/images/ashoka-manufacturing-floor.png';

function DiamondIcon() {
  return (
    <svg
      className="about-card__icon-svg"
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9.5 3.5H30.5L38 13.5L20 33L2 13.5L9.5 3.5Z"
        fill="currentColor"
      />
      <path
        d="M3.4 13.5H36.6M10.4 4.2L14.8 13.5L20 31.4L25.2 13.5L29.6 4.2M14.8 13.5L20 4.5L25.2 13.5"
        stroke="#fffaf0"
        strokeWidth="1.9"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      className="about-card__icon-svg"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.2 3.2C17.4 2.5 18 2 18.8 2H21.2C22 2 22.6 2.5 22.8 3.2L23.7 6.3C24.7 6.6 25.6 7 26.5 7.5L29.3 5.9C30 5.5 30.8 5.6 31.4 6.2L33.1 7.9C33.7 8.5 33.8 9.3 33.4 10L31.8 12.8C32.3 13.7 32.7 14.6 33 15.6L36.1 16.5C36.8 16.7 37.3 17.3 37.3 18.1V20.5C37.3 21.3 36.8 21.9 36.1 22.1L33 23C32.7 24 32.3 24.9 31.8 25.8L33.4 28.6C33.8 29.3 33.7 30.1 33.1 30.7L31.4 32.4C30.8 33 30 33.1 29.3 32.7L26.5 31.1C25.6 31.6 24.7 32 23.7 32.3L22.8 35.4C22.6 36.1 22 36.6 21.2 36.6H18.8C18 36.6 17.4 36.1 17.2 35.4L16.3 32.3C15.3 32 14.4 31.6 13.5 31.1L10.7 32.7C10 33.1 9.2 33 8.6 32.4L6.9 30.7C6.3 30.1 6.2 29.3 6.6 28.6L8.2 25.8C7.7 24.9 7.3 24 7 23L3.9 22.1C3.2 21.9 2.7 21.3 2.7 20.5V18.1C2.7 17.3 3.2 16.7 3.9 16.5L7 15.6C7.3 14.6 7.7 13.7 8.2 12.8L6.6 10C6.2 9.3 6.3 8.5 6.9 7.9L8.6 6.2C9.2 5.6 10 5.5 10.7 5.9L13.5 7.5C14.4 7 15.3 6.6 16.3 6.3L17.2 3.2ZM20 12.4C16.2 12.4 13.1 15.5 13.1 19.3C13.1 23.1 16.2 26.2 20 26.2C23.8 26.2 26.9 23.1 26.9 19.3C26.9 15.5 23.8 12.4 20 12.4Z"
        fill="currentColor"
      />
      <circle cx="20" cy="19.3" r="3.4" fill="currentColor" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg
      className="about-card__icon-svg"
      viewBox="0 0 46 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left sleeve cuff */}
      <path
        d="M1.5 16.5L7.8 6.4L13.2 9.7L6.9 19.8L1.5 16.5Z"
        fill="currentColor"
      />
      {/* Right sleeve cuff */}
      <path
        d="M44.5 16.5L38.2 6.4L32.8 9.7L39.1 19.8L44.5 16.5Z"
        fill="currentColor"
      />
      {/* Clasped hands */}
      <path
        d="M14.3 10.7L18.4 8.9C19.8 8.3 21.4 8.4 22.7 9.1L24.5 10.1L27.9 8.9C29.1 8.5 30.4 8.7 31.4 9.5L36.8 18.2L31.4 22.8L25.4 17.5C24.7 16.9 23.7 16.9 23 17.5L21.3 19C20.2 20 18.5 19.8 17.6 18.6C16.9 17.6 17.1 16.2 18 15.4L21.9 12.1L19.9 11C19.3 10.7 18.6 10.7 18 11L9.2 18.5L13.2 22L22.3 29.8C23.1 30.5 24.3 30.4 25 29.6C25.6 28.9 25.5 27.8 24.8 27.1L21.5 24.3L22.7 23.2L26.3 26.4C27.1 27.1 28.3 27 29 26.2C29.6 25.5 29.5 24.4 28.8 23.8L25.3 20.7L26.4 19.6L29.6 22.4C30.4 23.1 31.5 23 32.1 22.2"
        fill="currentColor"
      />
      <path
        d="M12.2 23.6C11.4 24.4 11.4 25.7 12.2 26.4C13 27.1 14.2 27.1 15 26.3L16 25.2C16.8 24.4 16.8 23.1 16 22.4C15.2 21.7 14 21.7 13.2 22.5L12.2 23.6ZM15.5 26.8C14.7 27.6 14.7 28.8 15.5 29.5C16.3 30.2 17.5 30.2 18.3 29.4L19.4 28.2C20.2 27.4 20.2 26.2 19.4 25.5C18.6 24.8 17.4 24.8 16.6 25.6L15.5 26.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg
      className="about-card__icon-svg"
      viewBox="0 0 36 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 3L32 8.8V19.2C32 28 26 34.4 18 37.4C10 34.4 4 28 4 19.2V8.8L18 3Z"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 20.1L16.4 24L24.2 15.6"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FEATURES = [
  {
    id: 'quality',
    title: 'Quality First',
    lines: ['Quality', 'First'],
    Icon: DiamondIcon,
  },
  {
    id: 'reliability',
    title: 'Reliable Performance',
    lines: ['Reliable', 'Performance'],
    Icon: GearIcon,
  },
  {
    id: 'innovation',
    title: 'Innovative Solutions',
    lines: ['Innovative', 'Solutions'],
    Icon: HandshakeIcon,
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    lines: ['Customer', 'Satisfaction'],
    Icon: ShieldCheckIcon,
  },
];

export default function AboutPage({
  onMenuOpen,
  menuOpen,
  onBrandClick,
  onNavigateHome,
}) {
  return (
    <div className="about-viewport">
      <div className="about-frame">
        {/* SECTION A, B, C, D — HERO + BUILDING + HEADING + BREADCRUMB + CURVED GOLD SEPARATOR */}
        <section className="about-hero" aria-label="About Us Banner">
          <div className="about-hero__media" aria-hidden="true">
            <img
              src={ABOUT_HERO_BG}
              alt=""
              className="about-hero__bg-img"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              draggable={false}
            />
            <div className="about-hero__atmosphere" />
          </div>

          {/* Reused Page 1 Header */}
          <Header
            onMenuOpen={onMenuOpen}
            menuOpen={menuOpen}
            onBrandClick={onBrandClick}
          />

          <div className="about-hero__content">
            <h1 className="about-hero__heading">
              <span className="about-hero__heading-white">About</span>{' '}
              <span className="about-hero__heading-gold">Us</span>
            </h1>

            <nav className="about-breadcrumb" aria-label="Breadcrumb">
              <ol className="about-breadcrumb__list">
                <li className="about-breadcrumb__item">
                  <a
                    href="/"
                    className="about-breadcrumb__link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome();
                    }}
                  >
                    Home
                  </a>
                </li>
                <li className="about-breadcrumb__sep" aria-hidden="true">
                  &rsaquo;
                </li>
                <li className="about-breadcrumb__current" aria-current="page">
                  About Us
                </li>
              </ol>
            </nav>
          </div>

          {/* SECTION D — CURVED GOLD SEPARATOR */}
          <div className="about-curve" aria-hidden="true">
            <svg
              className="about-curve__svg"
              viewBox="0 0 328 56"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="aboutGoldCurveGrad"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="30"
                  x2="328"
                  y2="20"
                >
                  <stop offset="0%" stopColor="#a77217" stopOpacity="0.1" />
                  <stop offset="14%" stopColor="#d99a24" />
                  <stop offset="46%" stopColor="#fff1a6" />
                  <stop offset="52%" stopColor="#ffe175" />
                  <stop offset="78%" stopColor="#c9891a" />
                  <stop offset="94%" stopColor="#e5b344" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#f5d57a" stopOpacity="0.3" />
                </linearGradient>
                <radialGradient
                  id="aboutGoldSparkle"
                  cx="48%"
                  cy="52%"
                  r="18%"
                >
                  <stop offset="0%" stopColor="#fff8cc" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#f5c64e" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#f5c64e" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Gold curved metallic ribbon */}
              <path
                d="M0 49 C52 22 108 19 164 26 C220 33 274 28 328 4 L328 16 C274 37 220 42 162 36 C106 30 50 31 0 56 Z"
                fill="url(#aboutGoldCurveGrad)"
              />

              {/* Subtle gleaming highlight along the crest center */}
              <ellipse
                cx="162"
                cy="30"
                rx="48"
                ry="8"
                fill="url(#aboutGoldSparkle)"
              />

              {/* Warm white / cream panel upper boundary */}
              <path
                d="M0 54 C52 29 108 26 164 33 C220 40 274 34 328 8 L328 56 L0 56 Z"
                fill="#fdfdf9"
              />
            </svg>
          </div>
        </section>

        {/* SECTION E, F, G — CREAM CONTENT PANEL */}
        <main className="about-panel">
          <div className="about-panel__container">
            {/* Subtle gold accent rule matching ashoka-about-page-reference.png */}
            <div className="about-panel__accent" aria-hidden="true" />

            {/* SECTION E — COMPANY INFORMATION */}
            <section
              className="about-company"
              aria-labelledby="our-company-heading"
            >
              <h2 id="our-company-heading" className="about-company__heading">
                Our Company
              </h2>

              <div className="about-company__copy">
                <p className="about-company__paragraph">
                  Ashoka Power Looms is a power loom manufacturing company based
                  in Sivathapuram, Salem District, Tamil Nadu.
                </p>
                <p className="about-company__paragraph">
                  We manufacture different loom configurations to meet textile
                  weaving requirements, with electronic control and latest fast
                  reed systems.
                </p>
              </div>
            </section>

            {/* SECTION F — FOUR FEATURE CARDS */}
            <section
              className="about-features"
              aria-label="Core Company Strengths"
            >
              <div className="about-features__grid">
                {FEATURES.map(({ id, title, lines, Icon }) => (
                  <article key={id} className="about-card">
                    <div className="about-card__icon">
                      <Icon />
                    </div>
                    <h3 className="about-card__title" aria-label={title}>
                      {lines.map((line) => (
                        <span key={line} className="about-card__title-line">
                          {line}
                        </span>
                      ))}
                    </h3>
                  </article>
                ))}
              </div>
            </section>

            {/* SECTION G — BOTTOM FACTORY PHOTOGRAPH */}
            <section
              className="about-factory"
              aria-label="Ashoka Power Looms Manufacturing Facility"
            >
              <figure className="about-factory__figure">
                <img
                  src={ABOUT_FACTORY_IMG}
                  alt="Ashoka Power Looms manufacturing floor featuring a green power loom in the foreground and rows of weaving looms in the background"
                  className="about-factory__img"
                  loading="eager"
                  decoding="sync"
                />
              </figure>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
