import React from 'react';
import CompanyLogo from './CompanyLogo';

export default function Header({ onMenuOpen, menuOpen, onBrandClick }) {
  return (
    <header className="site-header" role="banner">
      <a
        href="#home-top"
        className="site-header__brand"
        onClick={(e) => {
          if (onBrandClick) {
            e.preventDefault();
            onBrandClick();
          }
        }}
        aria-label="Ashoka Power Looms — Home"
      >
        <CompanyLogo variant="header" eager />
        <span className="site-header__name">
          <span className="site-header__line">Ashoka</span>
          <span className="site-header__line">Power Looms</span>
        </span>
      </a>

      <button
        type="button"
        className={`site-header__menu-btn ${menuOpen ? 'is-open' : ''}`}
        onClick={onMenuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="site-navigation-drawer"
      >
        <span className="site-header__bar" aria-hidden="true" />
        <span className="site-header__bar" aria-hidden="true" />
        <span className="site-header__bar" aria-hidden="true" />
      </button>
    </header>
  );
}
