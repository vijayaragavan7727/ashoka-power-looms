import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PageNavBar from './components/PageNavBar';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import { normalizePathname } from './routes/routes';

const CareerPage = lazy(() => import('./pages/CareerPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const ROUTE_TITLES = {
  '/': 'Ashoka Power Looms — Manufacturers of Quality Power Looms | Salem, Tamil Nadu',
  '/products': 'Products — Weaving Machinery | Ashoka Power Looms',
  '/about': 'About Us — Ashoka Power Looms | Salem, Tamil Nadu',
  '/career': 'Career — Join Ashoka Power Looms | Salem, Tamil Nadu',
  '/contact': 'Contact Us — Ashoka Power Looms | Salem, Tamil Nadu',
};

function parseRoute(pathname, hash) {
  const route = normalizePathname(pathname);
  const hashId = hash ? hash.replace(/^#/, '') : null;
  return { route, hash: hashId };
}

export default function App() {
  const [navState, setNavState] = useState(() =>
    parseRoute(window.location.pathname, window.location.hash)
  );
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const { route: activeRoute, hash: activeHash } = navState;

  useEffect(() => {
    const onPopState = () => {
      setNavState(parseRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync canonical URL if someone visits an alias such as /about-us or /loom-models
  useEffect(() => {
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== activeRoute) {
      const canonical = activeHash ? `${activeRoute}#${activeHash}` : activeRoute;
      window.history.replaceState({}, '', canonical);
    }
  }, [activeRoute, activeHash]);

  // Update SEO document title per route
  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute] || ROUTE_TITLES['/'];
  }, [activeRoute]);

  // Scroll to target anchor on /products#id or top of page on route change
  useEffect(() => {
    if (activeHash) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(activeHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [activeRoute, activeHash]);

  const handleNavigate = useCallback((item) => {
    const rawTarget = item?.path || item?.target || '/';
    const [rawPath, rawHash] = rawTarget.split('#');
    const nextRoute = normalizePathname(rawPath);
    const nextHash = rawHash || null;
    const nextUrl = nextHash ? `${nextRoute}#${nextHash}` : nextRoute;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setNavState({ route: nextRoute, hash: nextHash });
  }, []);

  const handleProductEnquiry = useCallback((productName) => {
    setPreselectedProduct(productName);
    if (window.location.pathname !== '/contact') {
      window.history.pushState({}, '', '/contact');
    }
    setNavState({ route: '/contact', hash: null });
  }, []);

  const renderPage = () => {
    if (activeRoute === '/products') {
      return (
        <ProductsPage
          onProductEnquiry={handleProductEnquiry}
          onNavigate={handleNavigate}
        />
      );
    }

    if (activeRoute === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }

    if (activeRoute === '/career') {
      return (
        <Suspense
          fallback={
            <div className="corp-route-loading" role="status">
              Loading Career Page…
            </div>
          }
        >
          <CareerPage onNavigate={handleNavigate} />
        </Suspense>
      );
    }

    if (activeRoute === '/contact') {
      return (
        <Suspense
          fallback={
            <div className="corp-route-loading" role="status">
              Loading Contact Page…
            </div>
          }
        >
          <ContactPage
            preselectedProduct={preselectedProduct}
            onNavigate={handleNavigate}
          />
        </Suspense>
      );
    }

    return <HomePage onNavigate={handleNavigate} />;
  };

  return (
    <div className="corp-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header activeRoute={activeRoute} onNavigate={handleNavigate} />

      <main id="main-content" className="corp-main">
        {renderPage()}
        <PageNavBar activeRoute={activeRoute} onNavigate={handleNavigate} />
      </main>

      <Footer activeRoute={activeRoute} onNavigate={handleNavigate} />
    </div>
  );
}
