import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const CareerPage = lazy(() => import('./pages/CareerPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const PRODUCT_ANCHORS = new Set([
  'loom-1x2',
  'loom-1x4-under-pick',
  'loom-2x2',
  'loom-4x4-pick-pick',
  'loom-7-shuttle',
  'rapier-looms',
  'electronic-jacquard',
]);

function parseRoute(pathname, hash) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/career' || clean === '/careers') {
    return { route: '/career', section: null };
  }
  if (clean === '/contact' || clean === '/contact-us') {
    return { route: '/contact', section: null };
  }
  if (clean === '/about' || clean === '/about-us') {
    return { route: '/', section: 'about' };
  }
  if (clean === '/products' || clean === '/loom-models') {
    return { route: '/', section: 'products' };
  }
  if (clean === '/manufacturing' || clean === '/manufacturing-focus') {
    return { route: '/', section: 'manufacturing' };
  }
  const hashId = hash ? hash.replace(/^#/, '') : null;
  return { route: '/', section: hashId || null };
}

export default function App() {
  const [navState, setNavState] = useState(() =>
    parseRoute(window.location.pathname, window.location.hash)
  );
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const { route: activeRoute, section: pendingSection } = navState;

  useEffect(() => {
    const onPopState = () => {
      setNavState(parseRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO document title per route
  useEffect(() => {
    if (activeRoute === '/career') {
      document.title = 'Career — Join Ashoka Power Looms | Salem, Tamil Nadu';
    } else if (activeRoute === '/contact') {
      document.title = 'Contact Us — Ashoka Power Looms | Salem, Tamil Nadu';
    } else {
      document.title =
        'Ashoka Power Looms — Manufacturers of Quality Power Looms | Salem, Tamil Nadu';
    }
  }, [activeRoute]);

  // Handle scrolling to anchor section or top on route change
  useEffect(() => {
    if (activeRoute === '/career' || activeRoute === '/contact') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }

    if (pendingSection) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(
            PRODUCT_ANCHORS.has(pendingSection) ? 'products' : pendingSection
          );
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
    return undefined;
  }, [activeRoute, pendingSection]);

  // Active section scroll spy on Home
  useEffect(() => {
    if (activeRoute !== '/') return undefined;
    const sectionIds = ['home', 'products', 'manufacturing', 'about'];

    const onScroll = () => {
      const offset = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeRoute]);

  const handleNavigate = useCallback(
    (item) => {
      if (item.type === 'route') {
        if (window.location.pathname !== item.target) {
          window.history.pushState({}, '', item.target);
        }
        setNavState({ route: item.target, section: null });
        return;
      }

      const targetSection = item.target || 'home';
      const nextUrl = targetSection === 'home' ? '/' : `/#${targetSection}`;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      if (activeRoute !== '/') {
        setNavState({ route: '/', section: targetSection });
      } else {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setActiveSection(
          PRODUCT_ANCHORS.has(targetSection) ? 'products' : targetSection
        );
      }
    },
    [activeRoute]
  );

  const handleProductEnquiry = useCallback((productName) => {
    setPreselectedProduct(productName);
    if (window.location.pathname !== '/contact') {
      window.history.pushState({}, '', '/contact');
    }
    setNavState({ route: '/contact', section: null });
  }, []);

  return (
    <div className="corp-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header
        activeRoute={activeRoute}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main id="main-content" className="corp-main">
        {activeRoute === '/career' ? (
          <Suspense
            fallback={
              <div className="corp-route-loading" role="status">
                Loading Career Page…
              </div>
            }
          >
            <CareerPage onNavigate={handleNavigate} />
          </Suspense>
        ) : activeRoute === '/contact' ? (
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
        ) : (
          <HomePage
            onProductEnquiry={handleProductEnquiry}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
