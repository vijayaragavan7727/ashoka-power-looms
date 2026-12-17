import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import CareerPage from './pages/CareerPage';
import ContactSection from './components/ContactSection';

const GalleryPage = lazy(() => import('./pages/GalleryPage'));

const SECTION_IDS = ['home', 'products', 'about', 'career', 'contact'];

const PRODUCT_ANCHORS = new Set([
  'shuttle-loom',
  'rapier-looms',
  'electronic-jacquard',
]);

const DEFAULT_TITLE =
  'Ashoka Power Looms — Manufacturers of Quality Power Looms | Salem, Tamil Nadu';
const GALLERY_TITLE = 'Our Manufacturing Gallery — Ashoka Power Looms | Salem, Tamil Nadu';

function parseLocation(pathname, hash) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/gallery') {
    return { view: 'gallery', section: 'gallery' };
  }
  const hashId = hash ? hash.replace(/^#/, '') : '';
  if (hashId && (SECTION_IDS.includes(hashId) || PRODUCT_ANCHORS.has(hashId))) {
    return { view: 'main', section: hashId };
  }
  if (clean === '/products' || clean === '/loom-models') {
    return { view: 'main', section: 'products' };
  }
  if (clean === '/about' || clean === '/about-us') {
    return { view: 'main', section: 'about' };
  }
  if (clean === '/career' || clean === '/careers') {
    return { view: 'main', section: 'career' };
  }
  if (clean === '/contact' || clean === '/contact-us') {
    return { view: 'main', section: 'contact' };
  }
  return { view: 'main', section: 'home' };
}

export default function App() {
  const [routeState, setRouteState] = useState(() =>
    parseLocation(window.location.pathname, window.location.hash)
  );
  const [activeSection, setActiveSection] = useState(() => {
    const initial = parseLocation(window.location.pathname, window.location.hash);
    if (initial.view === 'gallery') return 'gallery';
    return PRODUCT_ANCHORS.has(initial.section) ? 'products' : initial.section;
  });

  const isGalleryView = routeState.view === 'gallery';

  // Browser Back / Forward navigation support
  useEffect(() => {
    const onPopState = () => {
      const next = parseLocation(window.location.pathname, window.location.hash);
      setRouteState(next);
      setActiveSection(
        next.view === 'gallery'
          ? 'gallery'
          : PRODUCT_ANCHORS.has(next.section)
            ? 'products'
            : next.section
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title when switching between Gallery and Main site
  useEffect(() => {
    document.title = isGalleryView ? GALLERY_TITLE : DEFAULT_TITLE;
  }, [isGalleryView]);

  // Scroll to top on Gallery view or scroll to pending anchor section on Main view
  useEffect(() => {
    if (isGalleryView) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }

    if (routeState.section && routeState.section !== 'home') {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(routeState.section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [isGalleryView, routeState.section]);

  // Scroll-spy on Main scrolling page
  useEffect(() => {
    if (isGalleryView) return undefined;

    const updateActive = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + viewportH >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const probeY = scrollY + Math.min(viewportH * 0.35, 220);
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [isGalleryView]);

  const handleNavigate = useCallback(
    (item) => {
      const raw = item?.target || item?.path || 'home';
      const targetId = raw.replace(/^\/?#?/, '') || 'home';

      if (targetId === 'gallery') {
        if (window.location.pathname !== '/gallery') {
          window.history.pushState({}, '', '/gallery');
        }
        setRouteState({ view: 'gallery', section: 'gallery' });
        setActiveSection('gallery');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const nextUrl = targetId === 'home' ? '/' : `/#${targetId}`;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      if (isGalleryView) {
        setRouteState({ view: 'main', section: targetId });
        setActiveSection(
          PRODUCT_ANCHORS.has(targetId) ? 'products' : targetId
        );
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('home');
        return;
      }

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(
          PRODUCT_ANCHORS.has(targetId) ? 'products' : targetId
        );
      }
    },
    [isGalleryView]
  );

  const handleProductEnquiry = useCallback(() => {
    handleNavigate({ target: 'contact' });
  }, [handleNavigate]);

  return (
    <div className="corp-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content" className="corp-main">
        {isGalleryView ? (
          <Suspense
            fallback={
              <div className="corp-route-loading" role="status">
                Loading Gallery…
              </div>
            }
          >
            <GalleryPage />
          </Suspense>
        ) : (
          <>
            {/* 1. HOME */}
            <HomePage />

            {/* 2. PRODUCTS */}
            <ProductsPage onProductEnquiry={handleProductEnquiry} />

            {/* 3. ABOUT US */}
            <AboutPage />

            {/* 4. CAREER */}
            <CareerPage />

            {/* 5. CONTACT US */}
            <ContactSection />
          </>
        )}
      </main>

      <Footer activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}
