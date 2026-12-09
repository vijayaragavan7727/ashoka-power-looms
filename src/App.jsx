import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import CareerPage from './pages/CareerPage';
import ContactSection from './components/ContactSection';

const SECTION_IDS = ['home', 'products', 'about', 'career', 'contact'];

const PRODUCT_ANCHORS = new Set([
  'shuttle-loom',
  'rapier-looms',
  'electronic-jacquard',
]);

function resolveInitialSection(pathname, hash) {
  const hashId = hash ? hash.replace(/^#/, '') : '';
  if (hashId && (SECTION_IDS.includes(hashId) || PRODUCT_ANCHORS.has(hashId))) {
    return hashId;
  }
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/products' || clean === '/loom-models') return 'products';
  if (clean === '/about' || clean === '/about-us') return 'about';
  if (clean === '/career' || clean === '/careers') return 'career';
  if (clean === '/contact' || clean === '/contact-us') return 'contact';
  return 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState(() => {
    const initial = resolveInitialSection(
      window.location.pathname,
      window.location.hash
    );
    return PRODUCT_ANCHORS.has(initial) ? 'products' : initial;
  });

  // Scroll smoothly to initial target section if user opened a deep link like /#products or /contact
  useEffect(() => {
    const initial = resolveInitialSection(
      window.location.pathname,
      window.location.hash
    );
    if (initial !== 'home') {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(initial);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  // Scroll-spy: update active navigation link based on currently visible section
  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, highlight Contact Us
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
  }, []);

  const handleNavigate = useCallback((item) => {
    const raw = item?.target || item?.path || 'home';
    const targetId = raw.replace(/^\/?#?/, '') || 'home';

    const nextHash = targetId === 'home' ? '/' : `/#${targetId}`;
    if (window.location.pathname + window.location.hash !== nextHash) {
      window.history.pushState({}, '', nextHash);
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
  }, []);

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
        {/* 1. HOME */}
        <HomePage />

        {/* 2. PRODUCTS */}
        <ProductsPage onProductEnquiry={handleProductEnquiry} />

        {/* 3. ABOUT US */}
        <AboutPage onNavigate={handleNavigate} />

        {/* 4. CAREER */}
        <CareerPage />

        {/* 5. CONTACT US */}
        <ContactSection />
      </main>

      <Footer activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}
