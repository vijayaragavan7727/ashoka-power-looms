import React from 'react';
import { Phone, Mail } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import GoldDivider from './GoldDivider';
import '../styles/footer.css';

const CTA_FACTORY_BG = '/images/ashoka-home-factory-bg-clean.png';

export const FOOTER_CONTACT_CONFIG = {
  whatsappUrl: 'https://wa.me/916380629867',
  phoneHref: 'tel:+916380629867',
  // Set verified owner email address here when supplied (e.g. 'info@ashokapowerlooms.com').
  // Leave empty until verified so no fake mailto link is created.
  email: '',
};

const FOOTER_NAV_LINKS = [
  { id: 'home', label: 'Home', path: '/', status: 'active' },
  { id: 'about', label: 'About', path: '/about-us', status: 'active' },
  { id: 'models', label: 'Machines', path: '/loom-models', status: 'active' },
  { id: 'contact', label: 'Contact', path: '/contact-us', status: 'active' },
];

function WhatsAppOutlineIcon() {
  return (
    <svg
      className="apl-footer__social-svg"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.04 2.5C6.8 2.5 2.55 6.75 2.55 11.99C2.55 13.68 2.99 15.32 3.82 16.76L2.48 21.5L7.35 20.22C8.74 20.98 10.36 21.42 12.04 21.42C17.28 21.42 21.53 17.17 21.53 11.93C21.53 6.69 17.28 2.5 12.04 2.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16.58 14.34C16.33 14.21 15.1 13.61 14.87 13.53C14.64 13.45 14.48 13.41 14.31 13.66C14.14 13.91 13.67 14.47 13.52 14.64C13.37 14.81 13.23 14.83 12.98 14.7C12.73 14.58 11.92 14.31 10.96 13.46C10.21 12.79 9.71 11.98 9.56 11.73C9.41 11.48 9.54 11.34 9.67 11.21C9.78 11.1 9.92 10.92 10.04 10.77C10.16 10.62 10.21 10.52 10.29 10.35C10.37 10.18 10.33 10.04 10.27 9.91C10.21 9.79 9.71 8.56 9.5 8.06C9.3 7.58 9.09 7.64 8.94 7.63C8.79 7.62 8.63 7.62 8.46 7.62C8.29 7.62 8.02 7.69 7.79 7.94C7.56 8.19 6.92 8.79 6.92 10.02C6.92 11.25 7.81 12.43 7.94 12.6C8.06 12.77 9.7 15.29 12.21 16.37C12.8 16.63 13.27 16.78 13.63 16.9C14.23 17.09 14.78 17.06 15.21 17C15.69 16.93 16.7 16.39 16.91 15.81C17.12 15.22 17.12 14.72 17.06 14.61C17 14.51 16.83 14.45 16.58 14.34Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer({
  activeRoute,
  onSelectRoute,
  onContactClick,
  onEmailPendingClick,
}) {
  const verifiedEmail = FOOTER_CONTACT_CONFIG.email.trim();

  return (
    <footer id="site-footer" className="apl-footer-viewport" role="contentinfo">
      <div className="apl-footer-frame">
        {/* CALL-TO-ACTION BANNER + GOLD CURVED WAVE */}
        <section
          className="apl-footer-cta"
          aria-labelledby="footer-cta-heading"
        >
          <div className="apl-footer-cta__bg" aria-hidden="true">
            <img
              src={CTA_FACTORY_BG}
              alt=""
              className="apl-footer-cta__img"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <div className="apl-footer-cta__overlay" />
          </div>

          <div className="apl-footer-cta__content">
            <h2 id="footer-cta-heading" className="apl-footer-cta__heading">
              <span className="apl-footer-cta__line apl-footer-cta__line--white">
                Let&apos;s Weave
              </span>{' '}
              <span className="apl-footer-cta__line apl-footer-cta__line--white">
                a Better Tomorrow
              </span>{' '}
              <span className="apl-footer-cta__line apl-footer-cta__line--gold">
                Together
              </span>
            </h2>

            <div className="apl-footer-cta__sparkle" aria-hidden="true" />

            <button
              type="button"
              className="apl-footer-cta__btn"
              onClick={onContactClick}
            >
              <span>Contact Us</span>
            </button>
          </div>

          {/* FLOWING GOLD CURVED WAVE + SECONDARY NAVY WAVE */}
          <div className="apl-footer-wave" aria-hidden="true">
            <svg
              className="apl-footer-wave__svg"
              viewBox="0 0 328 74"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="footerWaveGold"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="32"
                  x2="328"
                  y2="24"
                >
                  <stop offset="0%" stopColor="#e89e22" />
                  <stop offset="22%" stopColor="#fff2a8" />
                  <stop offset="44%" stopColor="#d99a24" />
                  <stop offset="66%" stopColor="#fff4b4" />
                  <stop offset="86%" stopColor="#f4b52c" />
                  <stop offset="100%" stopColor="#e59b1d" />
                </linearGradient>

                <linearGradient
                  id="footerWaveBlueFold"
                  gradientUnits="userSpaceOnUse"
                  x1="120"
                  y1="74"
                  x2="328"
                  y2="20"
                >
                  <stop offset="0%" stopColor="#041126" stopOpacity="0" />
                  <stop offset="45%" stopColor="#0c2650" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#123469" stopOpacity="0.6" />
                </linearGradient>

                <linearGradient
                  id="footerWaveAccentLine"
                  gradientUnits="userSpaceOnUse"
                  x1="160"
                  y1="62"
                  x2="328"
                  y2="44"
                >
                  <stop offset="0%" stopColor="#e8bc58" stopOpacity="0" />
                  <stop offset="55%" stopColor="#f3cf72" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#d6a032" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <path
                d="M0 24 C66 56 142 57 224 31 C264 19 298 10 328 4 L328 16 C296 22 262 31 222 42 C140 66 64 63 0 32 Z"
                fill="url(#footerWaveGold)"
              />

              <path
                d="M0 30 C64 61 140 64 222 40 C262 29 296 20 328 14 L328 74 L0 74 Z"
                fill="#041022"
              />

              <path
                d="M116 64 C190 54 258 34 328 17 L328 52 C276 46 214 55 152 74 L116 74 Z"
                fill="url(#footerWaveBlueFold)"
              />

              <path
                d="M168 62 C228 52 282 42 328 48"
                stroke="url(#footerWaveAccentLine)"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
          </div>
        </section>

        {/* BRANDING, THREE CONTACT ICONS, NAVIGATION, COPYRIGHT, GOLD ORNAMENT */}
        <div className="apl-footer-main">
          {/* COMPANY BRANDING */}
          <div className="apl-footer-brand">
            <a
              href="/"
              className="apl-footer-brand__logo-link"
              onClick={(e) => {
                e.preventDefault();
                onSelectRoute(FOOTER_NAV_LINKS[0]);
              }}
              aria-label="Ashoka Power Looms — Return to Home"
            >
              <CompanyLogo variant="footer-main" eager={false} />
            </a>

            <div className="apl-footer-brand__text">
              <div className="apl-footer-brand__name">
                <span className="apl-footer-brand__line">Ashoka</span>
                <span className="apl-footer-brand__line">Power Looms</span>
              </div>
              <p className="apl-footer-brand__tagline">
                Manufacturers of Quality Power Looms
              </p>
            </div>
          </div>

          {/* THREE CONTACT ICONS: WHATSAPP, CALL, EMAIL */}
          <div
            className="apl-footer-socials"
            role="group"
            aria-label="Direct Contact Options"
          >
            <a
              href={FOOTER_CONTACT_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="apl-footer-social-btn"
              data-footer-contact="whatsapp"
              aria-label="WhatsApp Ashoka Power Looms"
            >
              <WhatsAppOutlineIcon />
            </a>

            <a
              href={FOOTER_CONTACT_CONFIG.phoneHref}
              className="apl-footer-social-btn"
              data-footer-contact="call"
              aria-label="Call Ashoka Power Looms at +91 63806 29867"
            >
              <Phone
                className="apl-footer__social-svg"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </a>

            {verifiedEmail ? (
              <a
                href={`mailto:${verifiedEmail}`}
                className="apl-footer-social-btn"
                data-footer-contact="email"
                aria-label={`Email Ashoka Power Looms at ${verifiedEmail}`}
              >
                <Mail
                  className="apl-footer__social-svg"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                className="apl-footer-social-btn"
                data-footer-contact="email"
                data-email-pending="true"
                aria-label="Email Ashoka Power Looms — email address pending owner confirmation"
                title="Official email address pending owner confirmation"
                onClick={() => onEmailPendingClick?.()}
              >
                <Mail
                  className="apl-footer__social-svg"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {/* FOOTER NAVIGATION */}
          <nav className="apl-footer-nav" aria-label="Footer navigation">
            <ul className="apl-footer-nav__list">
              {FOOTER_NAV_LINKS.map((link, index) => {
                const isActive = activeRoute === link.path;
                return (
                  <React.Fragment key={link.id}>
                    {index > 0 && (
                      <li className="apl-footer-nav__sep" aria-hidden="true">
                        |
                      </li>
                    )}
                    <li className="apl-footer-nav__item">
                      <a
                        href={link.path}
                        className={`apl-footer-nav__link ${
                          isActive ? 'is-active' : ''
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectRoute(link);
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </nav>

          {/* Subtle horizontal gold hairline */}
          <div className="apl-footer-rule" aria-hidden="true" />

          {/* COPYRIGHT */}
          <p className="apl-footer-copy">
            &copy; 2026 Ashoka Power Looms. All rights reserved.
          </p>

          {/* GOLD ORNAMENTAL DIVIDER */}
          <div className="apl-footer-ornament">
            <GoldDivider className="apl-footer-ornament__divider" />
          </div>
        </div>
      </div>
    </footer>
  );
}
