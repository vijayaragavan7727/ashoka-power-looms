import React from 'react';
import { MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import {
  COMPANY,
  MACHINERY_PRODUCTS,
  NAV_ITEMS,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../data/companyData';

export default function Footer({ activeRoute, onNavigate }) {
  const handleNav = (event, item) => {
    event.preventDefault();
    onNavigate(item);
  };

  return (
    <footer className="corp-footer" role="contentinfo">
      <div className="corp-footer__accent-bar" aria-hidden="true" />

      <div className="corp-container corp-footer__grid">
        {/* Column 1: Brand Identity */}
        <div className="corp-footer__brand-col">
          <a
            href="/"
            className="corp-footer__brand"
            onClick={(e) => handleNav(e, NAV_ITEMS[0])}
            aria-label="Ashoka Power Looms — Home"
          >
            <CompanyLogo
              variant="footer"
              className="corp-footer__logo"
              eager={false}
            />
            <div>
              <h2 className="corp-footer__name">{COMPANY.name}</h2>
              <p className="corp-footer__tagline">{COMPANY.tagline}</p>
            </div>
          </a>

          <p className="corp-footer__summary">
            Power loom and textile weaving machinery manufacturer in
            Sivathapuram, Salem District, Tamil Nadu with 100% in-house
            manufacturing.
          </p>

          <p className="corp-footer__gstin">
            <span>GSTIN:</span> {COMPANY.gstin}
          </p>
        </div>

        {/* Column 2: Quick Navigation */}
        <div className="corp-footer__col">
          <h3 className="corp-footer__heading">Navigation</h3>
          <ul className="corp-footer__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.path;
              return (
                <li key={item.id}>
                  <a
                    href={item.path}
                    className={`corp-footer__link ${
                      isActive ? 'is-active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNav(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 3: Weaving Machinery */}
        <div className="corp-footer__col">
          <h3 className="corp-footer__heading">Weaving Machinery</h3>
          <ul className="corp-footer__list">
            {MACHINERY_PRODUCTS.map((product) => (
              <li key={product.id}>
                <a
                  href={`/products#${product.id}`}
                  className="corp-footer__link"
                  onClick={(e) =>
                    handleNav(e, {
                      id: product.id,
                      type: 'route',
                      target: `/products#${product.id}`,
                      path: `/products#${product.id}`,
                    })
                  }
                >
                  {product.name}
                  <span className="corp-footer__sub-spec">
                    {product.specValue}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Plant Location & Contact Page Link */}
        <div className="corp-footer__col">
          <h3 className="corp-footer__heading">Plant Address</h3>

          <address className="corp-footer__address corp-footer__address--top">
            <MapPin
              size={16}
              strokeWidth={2.2}
              className="corp-footer__pin"
              aria-hidden="true"
            />
            <span>{COMPANY.addressLines.join(' ')}</span>
          </address>

          <a
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="corp-footer__maps-link"
          >
            <span>Google Maps Directions</span>
            <ExternalLink size={13} strokeWidth={2.2} aria-hidden="true" />
          </a>

          <div className="corp-footer__contact-cta">
            <a
              href="/contact"
              className="corp-btn corp-btn--gold corp-btn--sm"
              onClick={(e) =>
                handleNav(e, {
                  id: 'contact',
                  type: 'route',
                  target: '/contact',
                  path: '/contact',
                })
              }
            >
              <span>Contact Us</span>
              <ArrowRight size={14} strokeWidth={2.3} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="corp-footer__bottom">
        <div className="corp-container corp-footer__bottom-inner">
          <p className="corp-footer__copy">
            &copy; {new Date().getFullYear()} {COMPANY.displayName}. All rights
            reserved.
          </p>
          <p className="corp-footer__location">
            Sivathapuram, Salem District – 636307, Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
