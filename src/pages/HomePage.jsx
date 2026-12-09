import React from 'react';
import CompanyLogo from '../components/CompanyLogo';

const MARQUEE_REPEATS = [0, 1, 2, 3];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="corp-hero-marquee__group" aria-hidden={hidden || undefined}>
      {MARQUEE_REPEATS.map((idx) => (
        <span key={idx} className="corp-hero-marquee__item">
          <span className="corp-hero-marquee__name">ASHOKA POWER LOOMS</span>{' '}
          <span className="corp-hero-marquee__place">SALEM</span>
          <span className="corp-hero-marquee__dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <section
      id="home"
      className="corp-hero corp-hero--centered"
      aria-label="Ashoka Power Looms Hero"
    >
      {/* Subtle centred radial ambient light behind the official logo */}
      <div className="corp-hero__ambient" aria-hidden="true" />

      <div className="corp-container corp-hero-center">
        {/* 1. Large Circular Official Logo */}
        <div className="corp-hero-center__logo-stage">
          <div className="corp-hero-center__halo" aria-hidden="true" />
          <CompanyLogo
            variant="hero"
            className="corp-hero-center__logo"
            eager
          />
        </div>

        {/* 2. ASHOKA POWER LOOMS Heading */}
        <h1 className="corp-hero-center__title">ASHOKA POWER LOOMS</h1>

        {/* 3. SALEM Gold Subtitle */}
        <p className="corp-hero-center__subtitle">SALEM</p>

        {/* 4. Decorative Gold & Green Divider */}
        <div className="corp-hero-center__divider" aria-hidden="true">
          <span className="corp-hero-center__divider-line corp-hero-center__divider-line--left" />
          <span className="corp-hero-center__divider-accent" />
          <span className="corp-hero-center__divider-diamond" />
          <span className="corp-hero-center__divider-accent" />
          <span className="corp-hero-center__divider-line corp-hero-center__divider-line--right" />
        </div>
      </div>

      {/* 5. Continuous Seamless Horizontal Marquee */}
      <div
        className="corp-hero-marquee"
        role="region"
        aria-label="Ashoka Power Looms Salem"
      >
        <div className="corp-hero-marquee__track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>

      {/* Existing Decorative Green & Yellow Corporate Wave Transition */}
      <div className="corp-hero__wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="corp-hero__wave-svg"
        >
          <path
            d="M0,48 C260,115 580,8 940,62 C1160,95 1320,76 1440,34 L1440,110 L0,110 Z"
            fill="#f7db3a"
          />
          <path
            d="M0,62 C290,122 610,20 960,72 C1180,104 1340,84 1440,48 L1440,110 L0,110 Z"
            fill="#117c38"
          />
          <path
            d="M0,84 C360,122 760,52 1140,86 C1280,98 1375,92 1440,76 L1440,110 L0,110 Z"
            fill="#f8f6f0"
          />
        </svg>
      </div>
    </section>
  );
}
