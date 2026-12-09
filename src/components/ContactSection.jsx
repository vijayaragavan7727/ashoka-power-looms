import React from 'react';
import {
  Phone,
  MapPin,
  ExternalLink,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import {
  COMPANY,
  CONTACTS,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_VIEW_URL,
} from '../data/companyData';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="corp-section corp-contact scroll-section scroll-section--full"
      aria-labelledby="contact-heading"
    >
      <div className="corp-contact__container">
        <div className="corp-contact__head">
          <span className="corp-eyebrow">Contact Us</span>
          <h2 id="contact-heading" className="corp-section-title">
            Connect with <span className="text-green">{COMPANY.displayName}</span>
          </h2>
          <p className="corp-contact__sub">
            Speak directly with our Salem manufacturing team for Shuttle Looms,
            Rapier Looms, Electronic Jacquard specifications, and plant visits.
          </p>
        </div>

        {/* Two Equal-Sized Contact Cards Side by Side on Desktop */}
        <div className="corp-contact__people">
          {CONTACTS.map((person, index) => (
            <article key={person.id} className="corp-person-card">
              <div className="corp-person-card__accent" aria-hidden="true" />

              <div className="corp-person-card__inner">
                <div className="corp-person-card__header">
                  <span className="corp-person-card__tag">
                    Contact 0{index + 1}
                  </span>
                  <h3 className="corp-person-card__name">{person.name}</h3>
                </div>

                <div className="corp-person-card__numbers">
                  <a
                    href={person.telHref}
                    className="corp-person-card__phone-row"
                    aria-label={`Call ${person.name} Primary Mobile ${person.phoneDisplay}`}
                  >
                    <span
                      className="corp-person-card__phone-icon"
                      aria-hidden="true"
                    >
                      <Phone size={17} strokeWidth={2.2} />
                    </span>
                    <span className="corp-person-card__phone-copy">
                      <span className="corp-person-card__phone-label">
                        Primary Mobile
                      </span>
                      <span className="corp-person-card__phone-val">
                        {person.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    href={person.gpayTelHref}
                    className="corp-person-card__phone-row"
                    aria-label={`Call ${person.name} Secondary Mobile ${person.gpayDisplay}`}
                  >
                    <span
                      className="corp-person-card__phone-icon corp-person-card__phone-icon--secondary"
                      aria-hidden="true"
                    >
                      <Phone size={17} strokeWidth={2.2} />
                    </span>
                    <span className="corp-person-card__phone-copy">
                      <span className="corp-person-card__phone-label">
                        Secondary Mobile
                      </span>
                      <span className="corp-person-card__phone-val">
                        {person.gpayDisplay}
                      </span>
                    </span>
                  </a>
                </div>

                <div className="corp-person-card__actions">
                  <a
                    href={person.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="corp-btn corp-btn--whatsapp"
                    aria-label={`WhatsApp ${person.name}`}
                  >
                    <MessageCircle
                      size={17}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={person.telHref}
                    className="corp-btn corp-btn--navy"
                    aria-label={`Call ${person.name} now`}
                  >
                    <Phone size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Factory Address Card Below the Two Contact Cards */}
        <article className="corp-address-card" aria-labelledby="plant-address-title">
          <div className="corp-address-card__accent" aria-hidden="true" />

          <div className="corp-address-card__inner">
            <div className="corp-address-card__head">
              <div className="corp-address-card__pin" aria-hidden="true">
                <MapPin size={22} strokeWidth={2.2} />
              </div>
              <div className="corp-address-card__body">
                <h3
                  id="plant-address-title"
                  className="corp-address-card__title"
                >
                  {COMPANY.name} — Plant Address
                </h3>
                <address className="corp-address-card__lines">
                  {COMPANY.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>

            <div className="corp-address-card__meta">
              <div className="corp-address-card__gstin">
                <ShieldCheck size={17} strokeWidth={2.2} aria-hidden="true" />
                <span>
                  <strong>GSTIN:</strong> {COMPANY.gstin}
                </span>
              </div>

              <div className="corp-address-card__maps">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn--green"
                  aria-label="Open Google Maps driving directions to Ashoka Power Looms"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
                </a>

                <a
                  href={GOOGLE_MAPS_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn--outline"
                  aria-label="View Ashoka Power Looms on Google Maps"
                >
                  <span>View on Maps</span>
                  <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
