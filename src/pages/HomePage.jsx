import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/companyData';
import CompanyLogo from '../components/CompanyLogo';

export default function HomePage({ onNavigate }) {
  return (
    <section
      id="home"
      className="corp-hero"
      aria-label="Ashoka Power Looms Hero"
    >
      <div className="corp-container corp-hero__grid">
        <div className="corp-hero__copy">
          <div className="corp-hero__brand-row">
            <CompanyLogo variant="hero" className="corp-hero__emblem" eager />
            <div className="corp-hero__badge">
              <span className="corp-hero__badge-dot" aria-hidden="true" />
              <span>Sivathapuram, Salem District, Tamil Nadu</span>
            </div>
          </div>

          <h1 className="corp-hero__title">
            <span className="corp-hero__title-white">ASHOKA</span>{' '}
            <span className="corp-hero__title-gold">POWER LOOMS</span>
          </h1>

          <p className="corp-hero__tagline">{COMPANY.tagline}</p>

          <p className="corp-hero__intro">
            Precision-engineered Shuttle Looms, Rapier Looms, and High-Speed Cam
            Drive Electronic Jacquards built with 100% in-house manufacturing
            and complete weaving setups under one roof.
          </p>

          <div className="corp-hero__ctas">
            <a
              href="/products"
              className="corp-btn corp-btn--gold"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({
                  type: 'route',
                  target: '/products',
                  path: '/products',
                });
              }}
            >
              <span>Explore Products</span>
              <ArrowRight size={17} strokeWidth={2.3} aria-hidden="true" />
            </a>

            <a
              href="/contact"
              className="corp-btn corp-btn--hero-outline"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({
                  type: 'route',
                  target: '/contact',
                  path: '/contact',
                });
              }}
            >
              <span>Contact Us</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: High-Quality Factory Floor Photograph */}
        <div className="corp-hero__visual">
          <figure className="corp-hero__media-card">
            <picture>
              <source srcSet={COMPANY.heroFactoryWebp} type="image/webp" />
              <img
                src={COMPANY.heroFactoryFallback}
                alt="Ashoka Power Looms manufacturing floor with green power loom and rows of weaving machinery"
                width={1024}
                height={768}
                className="corp-hero__img"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <figcaption className="corp-hero__media-caption">
              <span className="corp-hero__caption-pill">
                100% In-House Plant
              </span>
              <span>Sivathapuram, Salem – 636307</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Decorative Green & Yellow Corporate Wave Transition */}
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
