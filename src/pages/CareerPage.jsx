import React from 'react';
import { Phone, MapPin, ChevronRight, ExternalLink } from 'lucide-react';
import {
  COMPANY,
  CONTACTS,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../data/companyData';
import '../styles/career.css';

export default function CareerPage({ onNavigate }) {
  return (
    <div className="career-page">
      {/* Compact Page Header with Breadcrumb */}
      <section className="corp-page-hero" aria-labelledby="career-hero-heading">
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
              Career
            </span>
          </nav>

          <span className="corp-eyebrow corp-eyebrow--gold">
            Careers at Ashoka Power Looms — Page 04 of 05
          </span>

          <h1 id="career-hero-heading" className="corp-page-hero__title">
            Careers at{' '}
            <span className="corp-page-hero__gold">Ashoka Power Looms</span>
          </h1>

          <p className="corp-page-hero__sub">
            Connect directly with our Sivathapuram, Salem manufacturing plant
            for employment enquiries.
          </p>
        </div>
      </section>

      {/* Single Centred Direct Plant Contact Card */}
      <section
        className="career-direct"
        aria-labelledby="direct-plant-contact-heading"
      >
        <div className="corp-container career-direct__wrap">
          <article className="career-contact-card">
            <div className="career-contact-card__accent" aria-hidden="true" />

            <div className="career-contact-card__body">
              <div className="career-contact-card__head">
                <span className="career-contact-card__eyebrow">
                  Employment Enquiries
                </span>
                <h2
                  id="direct-plant-contact-heading"
                  className="career-contact-card__title"
                >
                  Direct Plant Contact
                </h2>
                <p className="career-contact-card__desc">
                  For employment enquiries at our Sivathapuram plant, contact:
                </p>
              </div>

              <div className="career-contact-card__phones">
                {CONTACTS.map((contact) => (
                  <a
                    key={contact.id}
                    href={contact.telHref}
                    className="career-contact-card__phone"
                    aria-label={`Call ${contact.name} at ${contact.phoneDisplay}`}
                  >
                    <span
                      className="career-contact-card__phone-icon"
                      aria-hidden="true"
                    >
                      <Phone size={18} strokeWidth={2.2} />
                    </span>
                    <span className="career-contact-card__phone-text">
                      <strong>{contact.name}</strong>
                      <span className="career-contact-card__dash"> — </span>
                      <span className="career-contact-card__number">
                        {contact.phoneDisplay}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="career-contact-card__address-box">
                <span
                  className="career-contact-card__pin-icon"
                  aria-hidden="true"
                >
                  <MapPin size={20} strokeWidth={2.2} />
                </span>
                <address className="career-contact-card__address">
                  {COMPANY.addressLines.join(' ')}
                </address>
              </div>

              <div className="career-contact-card__actions">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn--green career-contact-card__maps-btn"
                >
                  <span>Plant Directions on Google Maps</span>
                  <ExternalLink size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
