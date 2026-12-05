import React, { useEffect, useRef } from 'react';
import CompanyLogo from './CompanyLogo';
import { NAV_ROUTES } from '../routes/routes';

export default function NavigationDrawer({
  isOpen,
  activeRoute,
  onSelectRoute,
  onClose,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`nav-drawer-root ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
    >
      <div
        className="nav-drawer__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="site-navigation-drawer"
        className="nav-drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Primary Navigation"
      >
        <div className="nav-drawer__header">
          <div className="nav-drawer__brand">
            <CompanyLogo variant="drawer" eager={false} />
            <div className="nav-drawer__brand-text">
              <span className="nav-drawer__title">Ashoka</span>
              <span className="nav-drawer__subtitle">Power Looms</span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="nav-drawer__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="nav-drawer__nav" aria-label="Main menu">
          <ul className="nav-drawer__list">
            {NAV_ROUTES.map((route, index) => {
              const isActive = activeRoute === route.path;
              const isPlanned = route.status === 'planned';
              return (
                <li
                  key={route.id}
                  className="nav-drawer__item"
                  style={{ '--item-index': index }}
                >
                  <a
                    href={isPlanned ? `#${route.id}` : route.path}
                    className={`nav-drawer__link ${isActive ? 'is-active' : ''} ${
                      isPlanned ? 'is-planned' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectRoute(route);
                    }}
                  >
                    <span className="nav-drawer__link-main">
                      <span className="nav-drawer__code">{route.code}</span>
                      <span className="nav-drawer__dash" aria-hidden="true">
                        –
                      </span>
                      <span className="nav-drawer__link-label">{route.label}</span>
                    </span>
                    {isActive ? (
                      <span className="nav-drawer__badge nav-drawer__badge--active">
                        Current
                      </span>
                    ) : isPlanned ? (
                      <span className="nav-drawer__badge">Coming Soon</span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-drawer__footer">
          <p className="nav-drawer__tagline">
            Manufacturers of Quality Power Looms
          </p>
          <p className="nav-drawer__location">Salem - 636307</p>
        </div>
      </aside>
    </div>
  );
}
