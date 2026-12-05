import React from 'react';
import { Phone, Mail, Home as HomeIcon } from 'lucide-react';
import { NAV_ROUTES, getAdjacentRoutes } from '../routes/routes';

export const COMPACT_FOOTER_CONTACT = {
  whatsappUrl: 'https://wa.me/916380629867',
  phoneHref: 'tel:+916380629867',
  // Set verified owner email address here when supplied.
  // Leave empty until verified so no fabricated email is displayed.
  email: '',
};

function WhatsAppIcon() {
  return (
    <svg
      className="compact-footer__icon-svg"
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

export default function CompactFooterNav({
  activeRoute,
  onNavigate,
  onEmailPendingClick,
}) {
  const { index, prev, next } = getAdjacentRoutes(activeRoute);
  const isHome = index === 0;
  const isContact = index === NAV_ROUTES.length - 1;
  const verifiedEmail = COMPACT_FOOTER_CONTACT.email.trim();

  const prevLabel = isContact ? '← Manufacturing Focus' : '← Previous';
  const nextLabel = isHome ? 'Explore About Us →' : 'Next →';

  return (
    <footer
      id="site-compact-footer"
      className="compact-footer"
      role="contentinfo"
      aria-label="Page navigation and quick contact"
    >
      <div className="compact-footer__inner">
        {/* PAGE NAVIGATION CONTROLS */}
        <nav
          className={`compact-footer__nav ${
            isHome ? 'compact-footer__nav--home' : ''
          }`}
          aria-label="Page sequence navigation"
        >
          {prev ? (
            <button
              type="button"
              className="screen-nav-btn screen-nav-btn--prev"
              onClick={() => onNavigate(prev.path, 'prev')}
              aria-label={`Previous page: ${prev.label}`}
            >
              <span>{prevLabel}</span>
            </button>
          ) : (
            <span className="compact-footer__spacer" aria-hidden="true" />
          )}

          {/* Compact Step Dots */}
          <div
            className="compact-footer__dots"
            role="tablist"
            aria-label="Pages"
          >
            {NAV_ROUTES.map((route, idx) => {
              const active = idx === index;
              return (
                <button
                  key={route.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to ${route.code} – ${route.label}`}
                  title={`${route.code} – ${route.label}`}
                  className={`compact-footer__dot ${active ? 'is-active' : ''}`}
                  onClick={() =>
                    onNavigate(
                      route.path,
                      idx > index ? 'next' : idx < index ? 'prev' : 'none'
                    )
                  }
                />
              );
            })}
          </div>

          {next ? (
            <button
              type="button"
              className={`screen-nav-btn screen-nav-btn--next ${
                isHome ? 'screen-nav-btn--explore' : ''
              }`}
              onClick={() => onNavigate(next.path, 'next')}
              aria-label={`Next page: ${next.label}`}
            >
              <span>{nextLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              className="screen-nav-btn screen-nav-btn--home"
              onClick={() => onNavigate('/', 'prev')}
              aria-label="Return to Home page"
            >
              <HomeIcon
                size={14}
                strokeWidth={2.2}
                className="screen-nav-btn__icon"
                aria-hidden="true"
              />
              <span>Home</span>
            </button>
          )}
        </nav>

        {/* COMPACT FOOTER META: CONTACT ICONS + COPYRIGHT */}
        <div className="compact-footer__meta">
          <div
            className="compact-footer__contacts"
            role="group"
            aria-label="Direct Contact Options"
          >
            <a
              href={COMPACT_FOOTER_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="compact-footer__icon-btn"
              data-footer-contact="whatsapp"
              aria-label="WhatsApp Ashoka Power Looms"
            >
              <WhatsAppIcon />
            </a>

            <a
              href={COMPACT_FOOTER_CONTACT.phoneHref}
              className="compact-footer__icon-btn"
              data-footer-contact="call"
              aria-label="Call Ashoka Power Looms at +91 63806 29867"
            >
              <Phone
                className="compact-footer__icon-svg"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </a>

            {verifiedEmail ? (
              <a
                href={`mailto:${verifiedEmail}`}
                className="compact-footer__icon-btn"
                data-footer-contact="email"
                aria-label={`Email Ashoka Power Looms at ${verifiedEmail}`}
              >
                <Mail
                  className="compact-footer__icon-svg"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                className="compact-footer__icon-btn"
                data-footer-contact="email"
                data-email-pending="true"
                aria-label="Email Ashoka Power Looms — email address pending owner confirmation"
                title="Official email address pending owner confirmation"
                onClick={() => onEmailPendingClick?.()}
              >
                <Mail
                  className="compact-footer__icon-svg"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          <p className="compact-footer__copy">
            &copy; 2026 Ashoka Power Looms
          </p>
        </div>
      </div>
    </footer>
  );
}
