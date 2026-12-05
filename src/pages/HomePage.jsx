import React from 'react';
import Header from '../components/Header';
import CompanyLogo from '../components/CompanyLogo';
import GoldDivider from '../components/GoldDivider';
import BottomWave from '../components/BottomWave';

const FACTORY_BG_SRC = '/images/ashoka-home-factory-bg-clean.png';

export default function HomePage({ onMenuOpen, menuOpen, onBrandClick }) {
  return (
    <section
      id="home-top"
      className="home-viewport"
      aria-label="Ashoka Power Looms Home"
    >
      <div className="home-frame">
        {/* Background Factory Photograph — strictly derived from supplied asset */}
        <div className="home-bg" aria-hidden="true">
          {/* Desktop widescreen ambient continuation layer (same photograph, soft edges) */}
          <img
            src={FACTORY_BG_SRC}
            alt=""
            className="home-bg__ambient"
            loading="eager"
            decoding="async"
            draggable={false}
          />
          {/* Primary crisp factory photograph */}
          <img
            src={FACTORY_BG_SRC}
            alt=""
            className="home-bg__photo"
            loading="eager"
            decoding="async"
            draggable={false}
          />
          {/* Subtle top-header and bottom-wave dark navy transition matching reference */}
          <div className="home-bg__edge-blend" />
        </div>

        {/* Transparent Top Header */}
        <Header
          onMenuOpen={onMenuOpen}
          menuOpen={menuOpen}
          onBrandClick={onBrandClick}
        />

        {/* Hero Central Content */}
        <main className="home-hero">
          <div className="home-hero__emblem">
            <CompanyLogo variant="hero" eager />
          </div>

          <h1 className="home-hero__heading">
            <span className="home-hero__heading-white">Ashoka</span>{' '}
            <span className="home-hero__heading-gold">Power Looms</span>
          </h1>

          <p className="home-hero__tagline">
            Manufacturers of Quality Power Looms
          </p>

          <GoldDivider className="home-hero__divider" />
        </main>

        {/* Distinctive Flowing Navy & Gold Bottom Wave */}
        <BottomWave />
      </div>
    </section>
  );
}
