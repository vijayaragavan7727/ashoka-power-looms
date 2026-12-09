import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Cog,
  Wrench,
  ShieldCheck,
  Layers,
  Crosshair,
  Headphones,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { COMPANY, MACHINERY_PRODUCTS } from '../data/companyData';
import CompanyLogo from '../components/CompanyLogo';

const MANUFACTURING_STEPS = [
  {
    id: 'laser-cut',
    title: 'Laser-Cut Frames',
    detail:
      'Every structural frame and plate is laser-cut in-house for dimensional consistency.',
    Icon: Crosshair,
  },
  {
    id: 'drilled',
    title: 'Precision Drilling',
    detail:
      'Accurate hole alignment and assembly geometry machined directly inside our plant.',
    Icon: Layers,
  },
  {
    id: 'cnc-turned',
    title: 'CNC-Turned Components',
    detail:
      'Shafts, rollers, and mechanical parts CNC-turned right at our own facility.',
    Icon: Cog,
  },
  {
    id: 'final-assembly',
    title: 'Complete Final Assembly',
    detail:
      'Zero outsourcing—assembled, fitted, and checked under one roof before delivery.',
    Icon: Wrench,
  },
];

const ABOUT_PILLARS = [
  {
    id: 'manufacturing',
    title: 'In-House Manufacturing Capabilities',
    description:
      'Complete in-plant fabrication covering laser cutting, drilling, CNC turning, and final loom assembly without outsourcing.',
    Icon: Cog,
  },
  {
    id: 'quality',
    title: 'Quality Commitment',
    description:
      'Machines built using genuine, branded spares and precision-machined parts engineered for smooth, vibration-free operation.',
    Icon: ShieldCheck,
  },
  {
    id: 'technology',
    title: 'Weaving & Control Technology',
    description:
      "Rapier Looms from 150 cm to 300 cm width and High-Speed Cam Drive Electronic Jacquards featuring our own 'ASHOKA' branded modules.",
    Icon: Cpu,
  },
  {
    id: 'support',
    title: 'Single-Roof Setup & Support',
    description:
      'Complete weaving setups with essential parts and fittings under one roof, designed for reliable performance and easy service.',
    Icon: Headphones,
  },
];

function ProductCard({ product, onProductEnquiry }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const hasGallery = product.images.length > 1;
  const activeImage = product.images[activePhotoIndex] || product.images[0];

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <article
      id={product.id}
      className="corp-product-card corp-product-card--three reveal"
    >
      {/* Pure #FFFFFF White Studio Image Container */}
      <div className="corp-product-card__media corp-product-card__media--studio">
        <span className="corp-product-card__code">Product {product.code}</span>

        <div className="corp-product-stage">
          <picture key={activeImage.src}>
            <source srcSet={activeImage.src} type="image/webp" />
            <img
              src={activeImage.fallback}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className="corp-product-card__img corp-product-card__img--fade"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>

        {/* Two-View Interactive Gallery Switcher (for Shuttle Loom) */}
        {hasGallery && (
          <div
            className="corp-gallery-bar"
            role="group"
            aria-label={`${product.name} photograph views`}
          >
            <button
              type="button"
              className="corp-gallery-nav-btn"
              onClick={handlePrevPhoto}
              aria-label={`Previous ${product.name} view`}
            >
              <ChevronLeft size={15} strokeWidth={2.3} aria-hidden="true" />
            </button>

            <div className="corp-gallery-thumbs" role="tablist">
              {product.images.map((img, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${product.name} ${img.label}`}
                    className={`corp-gallery-thumb ${
                      isSelected ? 'is-active' : ''
                    }`}
                    onClick={() => setActivePhotoIndex(idx)}
                  >
                    <img
                      src={img.thumb || img.src}
                      alt=""
                      width={200}
                      height={152}
                      className="corp-gallery-thumb__img"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="corp-gallery-thumb__label">
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="corp-gallery-nav-btn"
              onClick={handleNextPhoto}
              aria-label={`Next ${product.name} view`}
            >
              <ChevronRight size={15} strokeWidth={2.3} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Product Body */}
      <div className="corp-product-card__body">
        <h3 className="corp-product-card__title">{product.name}</h3>

        <div className="corp-product-card__spec">
          <span className="corp-product-card__spec-label">
            {product.specLabel}:
          </span>{' '}
          <strong className="corp-product-card__spec-value">
            {product.specValue}
          </strong>
        </div>

        <div className="corp-product-card__desc">
          {product.descriptions.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <ul className="corp-product-card__list">
          {product.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2
                size={16}
                strokeWidth={2.2}
                className="corp-product-card__check"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="corp-product-card__actions">
          <button
            type="button"
            className="corp-btn corp-btn--primary"
            onClick={() => onProductEnquiry(product.name)}
          >
            <span>Product Enquiry</span>
            <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function HomePage({ onProductEnquiry, onNavigate }) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ====================================================================
          SECTION 1 — CORPORATE HERO + GREEN & YELLOW WAVE TRANSITION
          ==================================================================== */}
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
              Precision-engineered Shuttle Looms, Rapier Looms, and High-Speed
              Cam Drive Electronic Jacquards built with 100% in-house
              manufacturing and complete weaving setups under one roof.
            </p>

            <div className="corp-hero__ctas">
              <a
                href="/#products"
                className="corp-btn corp-btn--gold"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ type: 'section', target: 'products' });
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
                  onNavigate({ type: 'route', target: '/contact' });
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

      {/* ====================================================================
          SECTION 2 — OUR WEAVING MACHINERY (EXACT 3 CATEGORIES IN ORDER)
          01. SHUTTLE LOOM (2-view gallery)
          02. RAPIER LOOMS (1 photograph)
          03. ELECTRONIC JACQUARD (1 photograph)
          ==================================================================== */}
      <section
        id="products"
        className="corp-section corp-products"
        aria-labelledby="products-heading"
      >
        <div className="corp-container">
          <div className="corp-section-head reveal">
            <span className="corp-eyebrow">Product Catalogue</span>
            <h2 id="products-heading" className="corp-section-title">
              OUR <span className="text-green">WEAVING MACHINERY</span>
            </h2>
            <p className="corp-section-sub">
              Shuttle Looms, Rapier Looms, and Electronic Jacquard systems
              engineered and manufactured in-house under one roof.
            </p>
          </div>

          <div className="corp-machinery-grid">
            {MACHINERY_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductEnquiry={onProductEnquiry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3 — IN-HOUSE MANUFACTURING HIGHLIGHT
          ==================================================================== */}
      <section
        id="manufacturing"
        className="corp-section corp-mfg"
        aria-labelledby="manufacturing-heading"
      >
        <div className="corp-container">
          <div className="corp-mfg__layout">
            <div className="corp-mfg__content reveal">
              <span className="corp-eyebrow corp-eyebrow--gold">
                In-House Engineering &amp; Machining
              </span>

              <h2 id="manufacturing-heading" className="corp-mfg__title">
                100% In-House Manufacturing
              </h2>

              <blockquote className="corp-mfg__quote">
                &ldquo;{COMPANY.inHouseStatement}&rdquo;
              </blockquote>

              <div className="corp-mfg__steps">
                {MANUFACTURING_STEPS.map(({ id, title, detail, Icon }) => (
                  <div key={id} className="corp-mfg-step">
                    <div className="corp-mfg-step__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </div>
                    <div>
                      <h3 className="corp-mfg-step__title">{title}</h3>
                      <p className="corp-mfg-step__desc">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="corp-mfg__visuals reveal">
              <figure className="corp-mfg__photo-primary">
                <picture>
                  <source srcSet={COMPANY.heroFactoryWebp} type="image/webp" />
                  <img
                    src={COMPANY.heroFactoryFallback}
                    alt="Ashoka Power Looms in-house manufacturing floor and assembled looms"
                    width={1024}
                    height={768}
                    className="corp-mfg__img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>

              <figure className="corp-mfg__photo-secondary">
                <picture>
                  <source srcSet={COMPANY.powerLoomWebp} type="image/webp" />
                  <img
                    src={COMPANY.powerLoomFallback}
                    alt="Precision-machined Ashoka Power Loom mechanical frame and gear assembly"
                    width={800}
                    height={608}
                    className="corp-mfg__img corp-mfg__img--contain"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption className="corp-mfg__caption">
                  Precision-machined frame, gears, and mechanical assemblies
                  built in-plant
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4 — ABOUT US (FACTUAL COMPANY PROFILE)
          ==================================================================== */}
      <section
        id="about"
        className="corp-section corp-about"
        aria-labelledby="about-heading"
      >
        <div className="corp-container">
          <div className="corp-about__top">
            <div className="corp-about__copy reveal">
              <span className="corp-eyebrow">About Ashoka Power Looms</span>
              <h2 id="about-heading" className="corp-section-title">
                Dedicated Textile Machinery Manufacturing in{' '}
                <span className="text-green">Salem, Tamil Nadu</span>
              </h2>

              <p className="corp-about__lead">
                Ashoka Power Looms is a power loom manufacturing company based in
                Sivathapuram, Salem District, Tamil Nadu.
              </p>

              <p className="corp-about__text">
                We manufacture Shuttle Looms alongside Rapier Looms (150 cm to
                300 cm Width) and High-Speed Cam Drive Electronic Jacquards
                (960, 1280, 1536, up to 5,120 Hooks) built with our own
                &apos;ASHOKA&apos; branded modules. Every frame and component is
                laser-cut, drilled, and CNC-turned right at our own plant before
                final assembly, delivering a complete weaving setup including
                all essential parts and fittings under one roof.
              </p>

              <div className="corp-about__actions">
                <a
                  href="/contact"
                  className="corp-btn corp-btn--green"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ type: 'route', target: '/contact' });
                  }}
                >
                  <span>Contact Us</span>
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>

                <a
                  href="/career"
                  className="corp-btn corp-btn--navy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ type: 'route', target: '/career' });
                  }}
                >
                  <span>Explore Career Opportunities</span>
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="corp-about__media reveal">
              <figure className="corp-about__figure">
                <picture>
                  <source srcSet={COMPANY.buildingWebp} type="image/webp" />
                  <img
                    src={COMPANY.buildingFallback}
                    alt="Ashoka Power Looms manufacturing plant facility in Sivathapuram, Salem District"
                    width={1024}
                    height={723}
                    className="corp-about__img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption className="corp-about__figcaption">
                  Ashoka Power Looms Facility — Sivathapuram (Via), Salem
                  District – 636307
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="corp-about__pillars">
            {ABOUT_PILLARS.map(({ id, title, description, Icon }) => (
              <article key={id} className="corp-pillar-card reveal">
                <div className="corp-pillar-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2.2} />
                </div>
                <h3 className="corp-pillar-card__title">{title}</h3>
                <p className="corp-pillar-card__desc">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
