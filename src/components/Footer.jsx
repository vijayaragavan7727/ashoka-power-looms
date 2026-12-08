import React from 'react';
import { MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import {
  COMPANY,
  SPECIALIZED_PRODUCTS,
  NAV_ITEMS,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../data/companyData';

export default function Footer({ onNavigate }) {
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
            <img
              src={COMPANY.logoSvg}
              alt="Ashoka Power Looms circular logo"
              width={72}
              height={72}
              className="corp-footer__logo"
              loading="lazy"
              decoding="async"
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
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.path}
                  className="corp-footer__link"
                  onClick={(e) => handleNav(e, item)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Weaving Machinery */}
        <div className="corp-footer__col">
          <h3 className="corp-footer__heading">Weaving Machinery</h3>
          <ul className="corp-footer__list">
            <li>
              <a
                href="/#products"
                className="corp-footer__link"
                onClick={(e) =>
                  handleNav(e, {
                    id: 'products',
                    type: 'section',
                    target: 'products',
                    path: '/#products',
                  })
                }
              >
                Traditional Loom Configurations
                <span className="corp-footer__sub-spec">
                  1×2, 1×4 Under Pick, 2×2, 4×4 Pick &amp; Pick, 7 Shuttle
                </span>
              </a>
            </li>
            {SPECIALIZED_PRODUCTS.map((product) => (
              <li key={product.id}>
                <a
                  href={`/#${product.id}`}
                  className="corp-footer__link"
                  onClick={(e) =>
                    handleNav(e, {
                      id: product.id,
                      type: 'section',
                      target: product.id,
                      path: `/#${product.id}`,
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
