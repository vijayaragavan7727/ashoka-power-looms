import React, { useState, useCallback, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoomModels from './pages/LoomModels';
import ManufacturingFocus from './pages/ManufacturingFocus';
import Contact from './pages/Contact';
import NavigationDrawer from './components/NavigationDrawer';
import ScreenLayout from './components/ScreenLayout';
import { getRouteIndex } from './routes/routes';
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
  const [transitionDir, setTransitionDir] = useState('none');
  const [routeNotice, setRouteNotice] = useState('');

  const { route: activeRoute, modelId: activeModelId } = locationState;

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation(window.location.pathname);
      setTransitionDir('none');
      setLocationState(next);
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

  const navigateTo = useCallback((targetPath, explicitDirection) => {
    const next = parseLocation(targetPath);
    const canonicalPath =
      next.route === '/loom-models' && next.modelId
        ? `/loom-models/${next.modelId}`
        : next.route;

    setMenuOpen(false);
    setLocationState((prev) => {
      if (explicitDirection) {
        setTransitionDir(explicitDirection);
      } else if (prev.route !== next.route) {
        const prevIdx = getRouteIndex(prev.route);
        const nextIdx = getRouteIndex(next.route);
        setTransitionDir(nextIdx > prevIdx ? 'next' : 'prev');
      } else {
        setTransitionDir('none');
      }
      return next;
    });

    if (window.location.pathname !== canonicalPath) {
      window.history.pushState({}, '', canonicalPath);
    }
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
      navigateTo(modelId ? `/loom-models/${modelId}` : '/loom-models', 'none');
    },
    [navigateTo]
  );

  const handleContactAction = useCallback(() => {
    navigateTo('/contact-us', 'next');
  }, [navigateTo]);

  const handleEmailPendingClick = useCallback(() => {
    setRouteNotice('Official email address is pending owner confirmation.');
  }, []);

  const isOverlayActive = menuOpen || Boolean(activeModelId);

  return (
    <div className="app-shell">
      <ScreenLayout
        activeRoute={activeRoute}
        transitionDir={transitionDir}
        disableSwipe={isOverlayActive}
        onNavigate={navigateTo}
        onEmailPendingClick={handleEmailPendingClick}
      >
        {activeRoute === '/about-us' ? (
          <AboutPage
            onMenuOpen={handleOpenMenu}
            menuOpen={menuOpen}
            onBrandClick={handleBrandClick}
            onNavigateHome={() => navigateTo('/', 'prev')}
          />
        ) : activeRoute === '/loom-models' ? (
          <LoomModels
            onMenuOpen={handleOpenMenu}
            menuOpen={menuOpen}
            onBrandClick={handleBrandClick}
            onNavigateHome={() => navigateTo('/', 'prev')}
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
            onNavigateHome={() => navigateTo('/', 'prev')}
          />
        ) : (
          <HomePage
            onMenuOpen={handleOpenMenu}
            menuOpen={menuOpen}
            onBrandClick={handleBrandClick}
          />
        )}
      </ScreenLayout>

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
