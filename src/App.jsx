import React, { useState, useCallback, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoomModels from './pages/LoomModels';
import ManufacturingFocus from './pages/ManufacturingFocus';
import Contact from './pages/Contact';
import NavigationDrawer from './components/NavigationDrawer';
import Footer from './components/Footer';
import { LOOM_MODELS } from './data/loomModels';

function parseLocation(pathname) {
  if (pathname === '/about' || pathname === '/about-us') {
    return { route: '/about-us', modelId: null };
  }
  if (pathname === '/loom-models' || pathname === '/loom-models/') {
    return { route: '/loom-models', modelId: null };
  }
  if (pathname.startsWith('/loom-models/')) {
    const slug = pathname.slice('/loom-models/'.length).replace(/\/+$/, '');
    const match = LOOM_MODELS.find((m) => m.id === slug);
    return { route: '/loom-models', modelId: match ? match.id : null };
  }
  if (
    pathname === '/manufacturing-focus' ||
    pathname === '/manufacturing-focus/'
  ) {
    return { route: '/manufacturing-focus', modelId: null };
  }
  if (
    pathname === '/contact' ||
    pathname === '/contact-us' ||
    pathname === '/contact-us/'
  ) {
    return { route: '/contact-us', modelId: null };
  }
  return { route: '/', modelId: null };
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationState, setLocationState] = useState(() =>
    parseLocation(window.location.pathname)
  );
  const [routeNotice, setRouteNotice] = useState('');

  const { route: activeRoute, modelId: activeModelId } = locationState;

  useEffect(() => {
    const handlePopState = () => {
      setLocationState(parseLocation(window.location.pathname));
      setMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeRoute === '/about-us') {
      document.title = 'About Us — Ashoka Power Looms';
    } else if (activeRoute === '/loom-models') {
      const selected = LOOM_MODELS.find((m) => m.id === activeModelId);
      document.title = selected
        ? `${selected.name} — Our Loom Models — Ashoka Power Looms`
        : 'Our Loom Models — Ashoka Power Looms';
    } else if (activeRoute === '/manufacturing-focus') {
      document.title = 'Our Manufacturing Focus — Ashoka Power Looms';
    } else if (activeRoute === '/contact-us') {
      document.title = 'Contact Us — Ashoka Power Looms';
    } else {
      document.title = 'Ashoka Power Looms — Manufacturers of Quality Power Looms';
    }
  }, [activeRoute, activeModelId]);

  useEffect(() => {
    if (!routeNotice) return undefined;
    const timer = window.setTimeout(() => setRouteNotice(''), 3200);
    return () => window.clearTimeout(timer);
  }, [routeNotice]);

  const navigateTo = useCallback((targetPath) => {
    const next = parseLocation(targetPath);
    const canonicalPath =
      next.route === '/loom-models' && next.modelId
        ? `/loom-models/${next.modelId}`
        : next.route;

    setMenuOpen(false);
    setLocationState(next);
    if (window.location.pathname !== canonicalPath) {
      window.history.pushState({}, '', canonicalPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const handleBrandClick = useCallback(() => {
    navigateTo('/');
  }, [navigateTo]);

  const handleSelectRoute = useCallback(
    (route) => {
      setMenuOpen(false);
      if (route.status === 'active') {
        navigateTo(route.path);
        return;
      }
      setRouteNotice(`${route.label} page will be available in upcoming stages.`);
    },
    [navigateTo]
  );

  const handleSelectLoomModel = useCallback(
    (modelId) => {
      navigateTo(modelId ? `/loom-models/${modelId}` : '/loom-models');
    },
    [navigateTo]
  );

  const handleContactAction = useCallback(() => {
    navigateTo('/contact-us');
  }, [navigateTo]);

  const handleEmailPendingClick = useCallback(() => {
    setRouteNotice('Official email address is pending owner confirmation.');
  }, []);

  return (
    <div className="app-shell">
      {activeRoute === '/about-us' ? (
        <AboutPage
          onMenuOpen={handleOpenMenu}
          menuOpen={menuOpen}
          onBrandClick={handleBrandClick}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : activeRoute === '/loom-models' ? (
        <LoomModels
          onMenuOpen={handleOpenMenu}
          menuOpen={menuOpen}
          onBrandClick={handleBrandClick}
          onNavigateHome={() => navigateTo('/')}
          selectedModelId={activeModelId}
          onSelectModel={handleSelectLoomModel}
        />
      ) : activeRoute === '/manufacturing-focus' ? (
        <ManufacturingFocus
          onMenuOpen={handleOpenMenu}
          menuOpen={menuOpen}
          onBrandClick={handleBrandClick}
          onContactClick={handleContactAction}
        />
      ) : activeRoute === '/contact-us' ? (
        <Contact
          onMenuOpen={handleOpenMenu}
          menuOpen={menuOpen}
          onBrandClick={handleBrandClick}
          onNavigateHome={() => navigateTo('/')}
        />
      ) : (
        <HomePage
          onMenuOpen={handleOpenMenu}
          menuOpen={menuOpen}
          onBrandClick={handleBrandClick}
        />
      )}

      <Footer
        activeRoute={activeRoute}
        onSelectRoute={handleSelectRoute}
        onContactClick={handleContactAction}
        onEmailPendingClick={handleEmailPendingClick}
      />

      <NavigationDrawer
        isOpen={menuOpen}
        activeRoute={activeRoute}
        onSelectRoute={handleSelectRoute}
        onClose={handleCloseMenu}
      />

      {routeNotice && (
        <div className="route-toast" role="status" aria-live="polite">
          {routeNotice}
        </div>
      )}
    </div>
  );
}
