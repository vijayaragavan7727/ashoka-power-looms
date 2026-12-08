import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { COMPANY, CONTACTS, NAV_ITEMS } from '../data/companyData';

export default function Header({
  activeRoute,
  activeSection,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleItemClick = (event, item) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(item);
  };

  const isItemActive = (item) => {
    if (item.type === 'route') {
      return activeRoute === item.target;
    }
    if (activeRoute !== '/') return false;
    return activeSection === item.target;
  };

  return (
    <>
      <header
        className={`corp-header ${scrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        <div className="corp-container corp-header__inner">
          {/* Brand: Vector Circular Logo + Name + Tagline */}
          <a
            href="/"
            className="corp-header__brand"
            onClick={(e) => handleItemClick(e, NAV_ITEMS[0])}
            aria-label="Ashoka Power Looms — Home"
          >
            <img
              src={COMPANY.logoSvg}
              alt="Ashoka Power Looms circular emblem"
              width={56}
              height={56}
              className="corp-header__logo"
              loading="eager"
              decoding="async"
            />
            <span className="corp-header__brand-text">
              <span className="corp-header__name">{COMPANY.name}</span>
              <span className="corp-header__tagline">{COMPANY.tagline}</span>
            </span>
          </a>

          {/* Desktop Horizontal Navigation */}
          <nav className="corp-nav" aria-label="Primary Navigation">
            <ul className="corp-nav__list">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      className={`corp-nav__link ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => handleItemClick(e, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Direct Call Action + Mobile Menu Trigger */}
          <div className="corp-header__actions">
            <a
              href={CONTACTS[0].telHref}
              className="corp-header__call-pill"
              aria-label={`Call ${CONTACTS[0].name} at ${CONTACTS[0].phoneDisplay}`}
            >
              <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>{CONTACTS[0].phoneDisplay}</span>
            </a>

            <button
              type="button"
              className="corp-header__menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="corp-mobile-menu"
            >
              <Menu size={24} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`corp-drawer-root ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="corp-drawer__backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <aside
          id="corp-mobile-menu"
          className="corp-drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="corp-drawer__head">
            <div className="corp-drawer__brand">
              <img
                src={COMPANY.logoSvg}
                alt=""
                width={44}
                height={44}
                className="corp-drawer__logo"
              />
              <div>
                <div className="corp-drawer__title">{COMPANY.name}</div>
                <div className="corp-drawer__sub">{COMPANY.tagline}</div>
              </div>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="corp-drawer__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <nav className="corp-drawer__nav" aria-label="Mobile menu">
            <ul className="corp-drawer__list">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item);
                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      className={`corp-drawer__link ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => handleItemClick(e, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="corp-drawer__footer">
            {CONTACTS.map((c) => (
              <a
                key={c.id}
                href={c.telHref}
                className="corp-drawer__contact"
              >
                <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>
                  {c.name} – {c.phoneDisplay}
                </span>
              </a>
            ))}
            <p className="corp-drawer__gstin">GSTIN: {COMPANY.gstin}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
