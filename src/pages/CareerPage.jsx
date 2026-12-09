import React from 'react';
import { Phone, MapPin, ExternalLink } from 'lucide-react';
import {
  COMPANY,
  CONTACTS,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../data/companyData';
import '../styles/career.css';

export default function CareerPage() {
  return (
    <section
      id="career"
      className="career-direct scroll-section scroll-section--full"
      aria-labelledby="career-section-heading"
    >
      <div className="corp-container career-direct__wrap">
        <div className="career-direct__head">
          <span className="corp-eyebrow">Career</span>
          <h2 id="career-section-heading" className="corp-section-title">
            Careers at{' '}
            <span className="text-green">{COMPANY.displayName}</span>
          </h2>
          <p className="career-direct__sub">
            Connect directly with our Sivathapuram, Salem manufacturing plant
            for employment enquiries.
          </p>
        </div>

        <article className="career-contact-card">
          <div className="career-contact-card__accent" aria-hidden="true" />

          <div className="career-contact-card__body">
            <div className="career-contact-card__head">
              <span className="career-contact-card__eyebrow">
                Employment Enquiries
              </span>
              <h3 className="career-contact-card__title">
                Direct Plant Contact
              </h3>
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
  );
}
