import React from 'react';
import { ArrowRight, Cpu, Cog, ShieldCheck, Headphones } from 'lucide-react';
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

export default function AboutPage({ onNavigate }) {
  return (
    <section
      id="about"
      className="corp-section corp-about scroll-section scroll-section--full"
      aria-labelledby="about-heading"
    >
      <div className="corp-container">
        <div className="corp-about__top">
          <div className="corp-about__copy">
            <span className="corp-eyebrow">About Us</span>
            <h2 id="about-heading" className="corp-section-title">
              Dedicated Textile Machinery Manufacturing in{' '}
              <span className="text-green">Salem, Tamil Nadu</span>
            </h2>

            <p className="corp-about__lead">
              Ashoka Power Looms is a power loom manufacturing company based in
              Sivathapuram, Salem District, Tamil Nadu.
            </p>

            <p className="corp-about__text">
              We manufacture Shuttle Looms alongside Rapier Looms (150 cm to 300
              cm Width) and High-Speed Cam Drive Electronic Jacquards (960,
              1280, 1536, up to 5,120 Hooks) built with our own
              &apos;ASHOKA&apos; branded modules. {COMPANY.inHouseStatement}
            </p>

            <div className="corp-about__actions">
              <a
                href="#products"
                className="corp-btn corp-btn--green"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ target: 'products' });
                }}
              >
                <span>View Our Products</span>
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="corp-btn corp-btn--navy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ target: 'contact' });
                }}
              >
                <span>Contact Us</span>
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
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="corp-about__figcaption">
                Ashoka Power Looms Facility — Sivathapuram (Via), Salem District
                – 636307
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
  );
}
