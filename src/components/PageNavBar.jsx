import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NAV_ROUTES, getAdjacentRoutes } from '../routes/routes';

export default function PageNavBar({ activeRoute, onNavigate }) {
  const { index, total, current, prev, next } = getAdjacentRoutes(activeRoute);

  const goToRoute = (event, route) => {
    event.preventDefault();
    onNavigate({ type: 'route', target: route.path, path: route.path });
  };

  return (
    <nav
      className="corp-page-nav"
      aria-label="Page sequence navigation"
    >
      <div className="corp-container corp-page-nav__inner">
        {/* Previous Page Control */}
        <div className="corp-page-nav__slot corp-page-nav__slot--prev">
          {prev ? (
            <a
              href={prev.path}
              className="corp-page-nav__btn corp-page-nav__btn--prev"
              onClick={(e) => goToRoute(e, prev)}
              aria-label={`Previous page: ${prev.label}`}
            >
              <ArrowLeft size={16} strokeWidth={2.3} aria-hidden="true" />
              <span className="corp-page-nav__btn-copy">
                <span className="corp-page-nav__btn-meta">Previous</span>
                <span className="corp-page-nav__btn-label">{prev.label}</span>
              </span>
            </a>
          ) : (
            <span className="corp-page-nav__spacer" aria-hidden="true" />
          )}
        </div>

        {/* Center Page Indicator & 5 Navigation Dots */}
        <div className="corp-page-nav__center">
          <div className="corp-page-nav__counter" aria-live="polite">
            <span className="corp-page-nav__num">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="corp-page-nav__sep">/</span>
            <span className="corp-page-nav__total">
              {String(total).padStart(2, '0')}
            </span>
            <span className="corp-page-nav__current-name">{current.label}</span>
          </div>

          <ol
            className="corp-page-nav__dots"
            aria-label="Pages 1 to 5"
          >
            {NAV_ROUTES.map((route, i) => {
              const isCurrent = i === index;
              return (
                <li key={route.id}>
                  <a
                    href={route.path}
                    className={`corp-page-nav__dot ${
                      isCurrent ? 'is-active' : ''
                    }`}
                    aria-label={`Page ${route.code}: ${route.label}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    title={`${route.code} — ${route.label}`}
                    onClick={(e) => goToRoute(e, route)}
                  />
                </li>
              );
            })}
          </ol>
        </div>

        {/* Next Page Control */}
        <div className="corp-page-nav__slot corp-page-nav__slot--next">
          {next ? (
            <a
              href={next.path}
              className="corp-page-nav__btn corp-page-nav__btn--next"
              onClick={(e) => goToRoute(e, next)}
              aria-label={`Next page: ${next.label}`}
            >
              <span className="corp-page-nav__btn-copy corp-page-nav__btn-copy--right">
                <span className="corp-page-nav__btn-meta">Next</span>
                <span className="corp-page-nav__btn-label">{next.label}</span>
              </span>
              <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
            </a>
          ) : (
            <span className="corp-page-nav__spacer" aria-hidden="true" />
          )}
        </div>
      </div>
    </nav>
  );
}
