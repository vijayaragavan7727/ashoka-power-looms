import React from 'react';
import Header from '../components/Header';
import '../styles/contact.css';

const CONTACT_BUILDING_IMG = '/images/ashoka-contact-building.png';

const WHATSAPP_URL = 'https://wa.me/916380629867';
const CALL_URL = 'tel:6380629867';
const GPAY_CALL_URL = 'tel:9865088529';
const MAPS_DESTINATION =
  'Ashoka Power Looms, 4/118-1, Pethampatti, Murungapatti, Sivathapuram, Salem, Tamil Nadu 636307, India';
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  MAPS_DESTINATION
)}&travelmode=driving`;
const GOOGLE_MAPS_VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAPS_DESTINATION
)}`;

function WhatsAppIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16.92 14.48C16.65 14.34 15.33 13.7 15.08 13.61C14.84 13.52 14.66 13.48 14.48 13.75C14.3 14.02 13.79 14.62 13.63 14.8C13.47 14.98 13.31 15 13.04 14.87C12.77 14.74 11.9 14.45 10.87 13.53C10.07 12.82 9.53 11.94 9.37 11.67C9.21 11.4 9.35 11.25 9.49 11.12C9.61 11 9.76 10.8 9.89 10.65C10.02 10.49 10.07 10.38 10.16 10.2C10.25 10.02 10.2 9.86 10.14 9.73C10.07 9.6 9.53 8.28 9.31 7.74C9.09 7.22 8.87 7.29 8.7 7.28C8.55 7.27 8.37 7.27 8.19 7.27C8.01 7.27 7.72 7.34 7.47 7.61C7.22 7.88 6.53 8.53 6.53 9.85C6.53 11.17 7.49 12.44 7.63 12.62C7.76 12.8 9.52 15.51 12.22 16.67C12.86 16.95 13.36 17.11 13.75 17.24C14.4 17.44 14.98 17.41 15.45 17.34C15.97 17.26 17.05 16.69 17.28 16.06C17.5 15.43 17.5 14.89 17.44 14.78C17.37 14.66 17.19 14.6 16.92 14.48Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PhoneIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LocationPinIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 1.5C7.1 1.5 1.5 7.1 1.5 14C1.5 23.2 14 34.5 14 34.5C14 34.5 26.5 23.2 26.5 14C26.5 7.1 20.9 1.5 14 1.5ZM14 18.8C11.35 18.8 9.2 16.65 9.2 14C9.2 11.35 11.35 9.2 14 9.2C16.65 9.2 18.8 11.35 18.8 14C18.8 16.65 16.65 18.8 14 18.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DirectionsIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 14L14 6M14 6H7.5M14 6V12.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact({
  onMenuOpen,
  menuOpen,
  onBrandClick,
  onNavigateHome,
}) {
  return (
    <div className="contact-viewport">
      <div className="contact-frame">
        {/* SECTION 3 & 4 — BUILDING HERO + CONTACT US HEADING + BREADCRUMB + CURVED GOLD SEPARATOR */}
        <section className="contact-hero" aria-label="Contact Us Banner">
          <div className="contact-hero__media" aria-hidden="true">
            <img
              src={CONTACT_BUILDING_IMG}
              alt=""
              className="contact-hero__bg-img"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              draggable={false}
            />
            <div className="contact-hero__atmosphere" />
          </div>

          <Header
            onMenuOpen={onMenuOpen}
            menuOpen={menuOpen}
            onBrandClick={onBrandClick}
          />

          <div className="contact-hero__content">
            <h1 className="contact-hero__heading">
              <span className="contact-hero__heading-white">Contact</span>{' '}
              <span className="contact-hero__heading-gold">Us</span>
            </h1>

            <nav className="contact-breadcrumb" aria-label="Breadcrumb">
              <ol className="contact-breadcrumb__list">
                <li>
                  <a
                    href="/"
                    className="contact-breadcrumb__link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome();
                    }}
                  >
                    Home
                  </a>
                </li>
                <li className="contact-breadcrumb__sep" aria-hidden="true">
                  &rsaquo;
                </li>
                <li className="contact-breadcrumb__current" aria-current="page">
                  Contact Us
                </li>
              </ol>
            </nav>
          </div>

          {/* CURVED GOLD TRANSITION INTO CREAM CONTACT PANEL */}
          <div className="contact-curve" aria-hidden="true">
            <svg
              className="contact-curve__svg"
              viewBox="0 0 328 48"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="contactGoldCurveGrad"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="22"
                  x2="328"
                  y2="20"
                >
                  <stop offset="0%" stopColor="#a77217" stopOpacity="0.12" />
                  <stop offset="16%" stopColor="#d99a24" />
                  <stop offset="56%" stopColor="#fff2a8" />
                  <stop offset="66%" stopColor="#f5c644" />
                  <stop offset="88%" stopColor="#c9891a" />
                  <stop offset="100%" stopColor="#e5b344" stopOpacity="0.45" />
                </linearGradient>
                <radialGradient
                  id="contactGoldGleam"
                  cx="58%"
                  cy="44%"
                  r="18%"
                >
                  <stop offset="0%" stopColor="#fff9d1" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#f5c64e" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#f5c64e" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path
                d="M0 34 C56 12 114 14 176 20 C236 25 284 20 328 11 L328 21 C284 29 236 33 176 28 C114 23 56 22 0 42 Z"
                fill="url(#contactGoldCurveGrad)"
              />
              <ellipse
                cx="190"
                cy="21"
                rx="46"
                ry="7"
                fill="url(#contactGoldGleam)"
              />
              <path
                d="M0 39 C56 19 114 21 176 27 C236 31 284 26 328 15 L328 48 L0 48 Z"
                fill="#fdf9f1"
              />
            </svg>
          </div>
        </section>

        {/* SECTION 5–9 — CREAM CONTACT PANEL */}
        <main className="contact-panel">
          <div className="contact-panel__container">
            <div className="contact-panel__accent" aria-hidden="true" />

            {/* SECTION 5 — GET IN TOUCH */}
            <section
              className="contact-intro"
              aria-labelledby="get-in-touch-heading"
            >
              <h2 id="get-in-touch-heading" className="contact-intro__heading">
                Get in Touch
              </h2>
              <p className="contact-intro__desc">
                For machine details and business enquiries, contact our team.
              </p>
            </section>

            {/* SECTION 6 — CONTACT INFORMATION CARDS */}
            <section
              className="contact-cards"
              aria-label="Direct Contact Numbers"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-card"
                style={{ '--card-delay': '0ms' }}
                aria-label="WhatsApp or Phone: 63806 29867"
              >
                <span className="contact-info-card__badge contact-info-card__badge--whatsapp">
                  <WhatsAppIcon className="contact-info-card__icon" />
                </span>
                <span className="contact-info-card__meta">
                  <span className="contact-info-card__label">
                    WhatsApp / Phone
                  </span>
                  <span className="contact-info-card__number">63806 29867</span>
                </span>
              </a>

              <a
                href={GPAY_CALL_URL}
                className="contact-info-card"
                style={{ '--card-delay': '90ms' }}
                aria-label="GPay: 98650 88529"
              >
                <span className="contact-info-card__badge contact-info-card__badge--gpay">
                  <PhoneIcon className="contact-info-card__icon" />
                </span>
                <span className="contact-info-card__meta">
                  <span className="contact-info-card__label">GPay</span>
                  <span className="contact-info-card__number">98650 88529</span>
                </span>
              </a>
            </section>

            {/* SECTION 7 — CONTACT ACTION BUTTONS */}
            <section
              className="contact-actions"
              aria-label="Quick Contact Actions"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--whatsapp"
              >
                <WhatsAppIcon className="contact-btn__icon" />
                <span>WhatsApp</span>
              </a>

              <a href={CALL_URL} className="contact-btn contact-btn--call">
                <PhoneIcon className="contact-btn__icon" />
                <span>Call</span>
              </a>
            </section>

            {/* SECTION 8 & 9 — OUR ADDRESS + GOOGLE MAPS (CLEAN CREAM & GOLD CARD) */}
            <section
              className="contact-address-section"
              aria-labelledby="our-address-heading"
            >
              <div className="contact-address-card">
                <div className="contact-address-card__content">
                  <div className="contact-address-card__pin">
                    <LocationPinIcon className="contact-address-card__pin-svg" />
                  </div>

                  <div className="contact-address-card__text">
                    <h2
                      id="our-address-heading"
                      className="contact-address-card__heading"
                    >
                      Our Address
                    </h2>

                    <address className="contact-address-card__lines">
                      <span>4/118-1, Pethampatti,</span>
                      <span>Murungapatti (Po.),</span>
                      <span>Sivathapuram (Via),</span>
                      <span>Salem Dt. - 636 307,</span>
                      <span>Tamil Nadu, India.</span>
                    </address>

                    <div className="contact-maps-actions">
                      <a
                        href={GOOGLE_MAPS_DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-maps-link"
                        aria-label="Get driving directions to Ashoka Power Looms on Google Maps"
                      >
                        <span>Get Directions</span>
                        <DirectionsIcon className="contact-maps-link__icon" />
                      </a>

                      <a
                        href={GOOGLE_MAPS_VIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-maps-link contact-maps-link--secondary"
                        aria-label="View Ashoka Power Looms on Google Maps"
                      >
                        <span>View on Maps</span>
                        <DirectionsIcon className="contact-maps-link__icon" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
