import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Cog,
  Wrench,
  ShieldCheck,
  Layers,
  Crosshair,
  Headphones,
} from 'lucide-react';
import { COMPANY } from '../data/companyData';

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

export default function AboutPage({ onNavigate }) {
  return (
    <div className="about-page">
      {/* Page Hero with Breadcrumb */}
      <section className="corp-page-hero" aria-labelledby="about-page-heading">
        <div className="corp-container corp-page-hero__inner">
          <nav className="corp-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="corp-breadcrumb__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ type: 'route', target: '/', path: '/' });
              }}
            >
              Home
            </a>
            <ChevronRight
              size={14}
              strokeWidth={2.2}
              className="corp-breadcrumb__sep"
              aria-hidden="true"
            />
            <span className="corp-breadcrumb__current" aria-current="page">
              About Us
            </span>
          </nav>

          <span className="corp-eyebrow corp-eyebrow--gold">
            Company Profile — Page 03 of 05
          </span>

          <h1 id="about-page-heading" className="corp-page-hero__title">
            About <span className="corp-page-hero__gold">Ashoka Power Looms</span>
          </h1>

          <p className="corp-page-hero__sub">
            Dedicated power loom and textile weaving machinery manufacturing in
            Sivathapuram, Salem District, Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Company Profile + 4 Pillars */}
      <section
        id="about"
        className="corp-section corp-about"
        aria-labelledby="about-heading"
      >
        <div className="corp-container">
          <div className="corp-about__top">
            <div className="corp-about__copy">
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
                  href="/products"
                  className="corp-btn corp-btn--green"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({
                      type: 'route',
                      target: '/products',
                      path: '/products',
                    });
                  }}
                >
                  <span>View Our Products</span>
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>

                <a
                  href="/career"
                  className="corp-btn corp-btn--navy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({
                      type: 'route',
                      target: '/career',
                      path: '/career',
                    });
                  }}
                >
                  <span>Explore Career Opportunities</span>
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="corp-about__media">
              <figure className="corp-about__figure">
                <picture>
                  <source srcSet={COMPANY.buildingWebp} type="image/webp" />
                  <img
                    src={COMPANY.buildingFallback}
                    alt="Ashoka Power Looms manufacturing plant facility in Sivathapuram, Salem District"
                    width={1024}
                    height={723}
                    className="corp-about__img"
                    loading="eager"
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
              <article key={id} className="corp-pillar-card">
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

      {/* Retained 100% In-House Manufacturing Section within About Us */}
      <section
        className="corp-section corp-mfg"
        aria-labelledby="in-house-heading"
      >
        <div className="corp-container">
          <div className="corp-mfg__layout">
            <div className="corp-mfg__content">
              <span className="corp-eyebrow corp-eyebrow--gold">
                In-House Engineering &amp; Machining
              </span>

              <h2 id="in-house-heading" className="corp-mfg__title">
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

            <div className="corp-mfg__visuals">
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
    </div>
  );
}
