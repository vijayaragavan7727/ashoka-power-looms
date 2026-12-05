import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import { LOOM_MODELS } from '../data/loomModels';
import '../styles/loom-models.css';

function GoldArrowIcon() {
  return (
    <svg
      className="loom-arrow__svg"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 10H15.5M15.5 10L10.8 5.3M15.5 10L10.8 14.7"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BackArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="15"
      height="15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LoomModels({
  onMenuOpen,
  menuOpen,
  onBrandClick,
  onNavigateHome,
  selectedModelId,
  onSelectModel,
}) {
  const selectedModel =
    LOOM_MODELS.find((item) => item.id === selectedModelId) || null;

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    message: '',
  });

  const touchStartRef = useRef(null);

  useEffect(() => {
    setEnquiryOpen(false);
    setEnquirySubmitted(false);
    if (selectedModel) {
      const idx = LOOM_MODELS.findIndex((m) => m.id === selectedModel.id);
      if (idx >= 0) setCarouselIndex(idx);
      setFormState({
        name: '',
        contact: '',
        message: `Interested in ${selectedModel.name} configuration details.`,
      });
    }
  }, [selectedModelId]);

  const activeCarouselModel = LOOM_MODELS[carouselIndex] || LOOM_MODELS[0];

  const handlePrevModel = () => {
    setCarouselIndex((prev) =>
      prev === 0 ? LOOM_MODELS.length - 1 : prev - 1
    );
  };

  const handleNextModel = () => {
    setCarouselIndex((prev) =>
      prev === LOOM_MODELS.length - 1 ? 0 : prev + 1
    );
  };

  const handleCarouselTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleCarouselTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches?.[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) {
      handleNextModel();
    } else {
      handlePrevModel();
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.contact.trim()) return;
    setEnquirySubmitted(true);
  };

  return (
    <div className="looms-viewport">
      <div className="looms-frame">
        {/* HERO SECTION — Dark Navy & Gold Continuity + Curved Gold Separator */}
        <section className="looms-hero" aria-label="Our Loom Models Banner">
          <div className="looms-hero__backdrop" aria-hidden="true" />

          <Header
            onMenuOpen={onMenuOpen}
            menuOpen={menuOpen}
            onBrandClick={onBrandClick}
          />

          <div className="looms-hero__content">
            <h1 className="looms-hero__heading">
              <span className="looms-hero__heading-white">Our Loom</span>{' '}
              <span className="looms-hero__heading-gold">Models</span>
            </h1>

            <nav className="looms-breadcrumb" aria-label="Breadcrumb">
              <ol className="looms-breadcrumb__list">
                <li>
                  <a
                    href="/"
                    className="looms-breadcrumb__link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome();
                    }}
                  >
                    Home
                  </a>
                </li>
                <li className="looms-breadcrumb__sep" aria-hidden="true">
                  &rsaquo;
                </li>
                {selectedModel ? (
                  <>
                    <li>
                      <a
                        href="/loom-models"
                        className="looms-breadcrumb__link"
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectModel(null);
                        }}
                      >
                        Loom Models
                      </a>
                    </li>
                    <li className="looms-breadcrumb__sep" aria-hidden="true">
                      &rsaquo;
                    </li>
                    <li
                      className="looms-breadcrumb__current"
                      aria-current="page"
                    >
                      {selectedModel.name}
                    </li>
                  </>
                ) : (
                  <li className="looms-breadcrumb__current" aria-current="page">
                    Loom Models
                  </li>
                )}
              </ol>
            </nav>

            <p className="looms-hero__subtitle">
              Manufacturing a range of loom types and configurations.
            </p>
          </div>

          {/* Curved Gold Separator matching Page 02 transition */}
          <div className="looms-curve" aria-hidden="true">
            <svg
              className="looms-curve__svg"
              viewBox="0 0 328 56"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="loomsGoldCurveGrad"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="30"
                  x2="328"
                  y2="20"
                >
                  <stop offset="0%" stopColor="#a77217" stopOpacity="0.1" />
                  <stop offset="14%" stopColor="#d99a24" />
                  <stop offset="46%" stopColor="#fff1a6" />
                  <stop offset="52%" stopColor="#ffe175" />
                  <stop offset="78%" stopColor="#c9891a" />
                  <stop offset="94%" stopColor="#e5b344" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#f5d57a" stopOpacity="0.3" />
                </linearGradient>
                <radialGradient
                  id="loomsGoldSparkle"
                  cx="48%"
                  cy="52%"
                  r="18%"
                >
                  <stop offset="0%" stopColor="#fff8cc" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#f5c64e" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#f5c64e" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path
                d="M0 49 C52 22 108 19 164 26 C220 33 274 28 328 4 L328 16 C274 37 220 42 162 36 C106 30 50 31 0 56 Z"
                fill="url(#loomsGoldCurveGrad)"
              />
              <ellipse
                cx="162"
                cy="30"
                rx="48"
                ry="8"
                fill="url(#loomsGoldSparkle)"
              />
              <path
                d="M0 54 C52 29 108 26 164 33 C220 40 274 34 328 8 L328 56 L0 56 Z"
                fill="#fdfdf9"
              />
            </svg>
          </div>
        </section>

        {/* CREAM-WHITE CONTENT PANEL */}
        <main className="looms-panel">
          <div className="looms-panel__container">
            <div className="looms-panel__accent" aria-hidden="true" />

            {selectedModel ? (
              /* DEDICATED COMPACT SINGLE-SCREEN PRODUCT DETAIL VIEW */
              <section
                className="loom-detail"
                aria-labelledby="loom-detail-heading"
              >
                <div className="loom-detail__topbar">
                  <button
                    type="button"
                    className="loom-detail__back"
                    onClick={() => onSelectModel(null)}
                  >
                    <BackArrowIcon />
                    <span>All Loom Models</span>
                  </button>

                  <div
                    className="loom-detail__switcher"
                    role="group"
                    aria-label="Switch loom model"
                  >
                    {LOOM_MODELS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`loom-detail__pill ${
                          m.id === selectedModel.id ? 'is-active' : ''
                        }`}
                        onClick={() => onSelectModel(m.id)}
                        aria-current={m.id === selectedModel.id ? 'true' : undefined}
                      >
                        {m.code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="loom-detail__card">
                  <div className="loom-detail__media">
                    <img
                      src={selectedModel.image}
                      alt={selectedModel.imageAlt}
                      className="loom-detail__img"
                      loading="eager"
                      decoding="sync"
                    />
                  </div>

                  <div className="loom-detail__body">
                    <div className="loom-detail__header-row">
                      <span className="loom-detail__code">
                        Model {selectedModel.code}
                      </span>
                      <button
                        type="button"
                        className="loom-detail__enquiry-btn"
                        onClick={() => {
                          setEnquiryOpen((prev) => !prev);
                          setEnquirySubmitted(false);
                        }}
                        aria-expanded={enquiryOpen}
                      >
                        {enquiryOpen ? 'View Specs' : 'Enquire'}
                      </button>
                    </div>

                    <h2
                      id="loom-detail-heading"
                      className="loom-detail__title"
                    >
                      {selectedModel.displayTitle}
                    </h2>

                    {enquiryOpen ? (
                      <div className="loom-enquiry">
                        {enquirySubmitted ? (
                          <div
                            className="loom-enquiry__success"
                            role="status"
                            aria-live="polite"
                          >
                            <strong>
                              Enquiry recorded for {selectedModel.name}.
                            </strong>
                            <p>
                              Thank you, {formState.name}. Ashoka Power Looms
                              (Salem - 636307) will review your enquiry.
                            </p>
                          </div>
                        ) : (
                          <form
                            className="loom-enquiry__form"
                            onSubmit={handleFormSubmit}
                          >
                            <div className="loom-enquiry__row">
                              <input
                                id="enquiry-name"
                                type="text"
                                required
                                aria-label="Your Name"
                                placeholder="Your Name"
                                value={formState.name}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    name: e.target.value,
                                  }))
                                }
                              />
                              <input
                                id="enquiry-contact"
                                type="text"
                                required
                                aria-label="Phone or Email"
                                placeholder="Phone or Email"
                                value={formState.contact}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    contact: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="loom-enquiry__footer-row">
                              <input
                                id="enquiry-message"
                                type="text"
                                aria-label="Configuration Requirement"
                                value={formState.message}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    message: e.target.value,
                                  }))
                                }
                              />
                              <button
                                type="submit"
                                className="loom-enquiry__submit"
                              >
                                Send
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    ) : (
                      <>
                        <p className="loom-detail__desc">
                          {selectedModel.shortDescription}
                        </p>
                        <div className="loom-detail__specs">
                          <h3 className="loom-detail__specs-heading">
                            Technical Specifications
                          </h3>
                          {selectedModel.verifiedSpecs.length > 0 ? (
                            <dl className="loom-detail__spec-list">
                              {selectedModel.verifiedSpecs.map((spec) => (
                                <div
                                  key={spec.label}
                                  className="loom-detail__spec-row"
                                >
                                  <dt>{spec.label}</dt>
                                  <dd>{spec.value}</dd>
                                </div>
                              ))}
                            </dl>
                          ) : (
                            <p className="loom-detail__specs-pending">
                              Verified technical specifications for this loom
                              configuration are provided directly by Ashoka Power
                              Looms, Sivathapuram, Salem District, Tamil Nadu.
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>
            ) : (
              /* RESPONSIVE SINGLE-SCREEN CATALOGUE:
                 - Mobile (<= 767px): Interactive Horizontal Carousel + 4-Model Selector Grid
                 - Tablet/Desktop (>= 768px): All 4 Approved Product Rows in Balanced 2x2 Grid */
              <section
                className="looms-catalogue"
                aria-label="Loom Models Catalogue"
              >
                {/* MOBILE INTERACTIVE HORIZONTAL PRODUCT CAROUSEL */}
                <div
                  className="looms-carousel"
                  data-swipe-ignore="true"
                  onTouchStart={handleCarouselTouchStart}
                  onTouchEnd={handleCarouselTouchEnd}
                >
                  <article
                    key={activeCarouselModel.id}
                    className="loom-row loom-row--featured"
                  >
                    <div
                      className="loom-row__media"
                      onClick={() => onSelectModel(activeCarouselModel.id)}
                    >
                      <img
                        src={activeCarouselModel.image}
                        alt={activeCarouselModel.imageAlt}
                        className="loom-row__img"
                        loading="eager"
                        decoding="sync"
                      />
                    </div>

                    <div className="loom-row__content">
                      <div className="loom-row__info">
                        <span className="loom-row__index">
                          {activeCarouselModel.code} / 04
                        </span>
                        <h2 className="loom-row__title">
                          {activeCarouselModel.displayTitle}
                        </h2>
                        <p className="loom-row__desc">
                          {activeCarouselModel.shortDescription}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="loom-row__arrow-btn"
                        onClick={() => onSelectModel(activeCarouselModel.id)}
                        aria-label={`View details for ${activeCarouselModel.displayTitle}`}
                      >
                        <GoldArrowIcon />
                      </button>
                    </div>
                  </article>

                  {/* Carousel Controls */}
                  <div
                    className="looms-carousel__controls"
                    aria-label="Browse loom models"
                  >
                    <button
                      type="button"
                      className="looms-carousel__arrow"
                      onClick={handlePrevModel}
                      aria-label="Previous loom model"
                    >
                      <ChevronLeft size={16} strokeWidth={2.3} aria-hidden="true" />
                      <span>Prev</span>
                    </button>

                    <span className="looms-carousel__counter" aria-live="polite">
                      Model {activeCarouselModel.code} of 04
                    </span>

                    <button
                      type="button"
                      className="looms-carousel__arrow"
                      onClick={handleNextModel}
                      aria-label="Next loom model"
                    >
                      <span>Next</span>
                      <ChevronRight size={16} strokeWidth={2.3} aria-hidden="true" />
                    </button>
                  </div>

                  {/* All 4 Models Compact Selector Grid (2x2 on mobile) */}
                  <div
                    className="looms-thumbs"
                    role="tablist"
                    aria-label="Select loom model"
                  >
                    {LOOM_MODELS.map((model, idx) => {
                      const isActive = idx === carouselIndex;
                      return (
                        <button
                          key={model.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`looms-thumb ${isActive ? 'is-active' : ''}`}
                          onClick={() => setCarouselIndex(idx)}
                        >
                          <span className="looms-thumb__media">
                            <img
                              src={model.image}
                              alt=""
                              className="looms-thumb__img"
                              loading="lazy"
                              decoding="async"
                            />
                          </span>
                          <span className="looms-thumb__text">
                            <span className="looms-thumb__code">{model.code}</span>
                            <span className="looms-thumb__name">{model.name}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TABLET & DESKTOP 2x2 PRODUCT GRID (ALL 4 MODELS VISIBLE AT ONCE) */}
                <div className="looms-list">
                  {LOOM_MODELS.map((model, index) => (
                    <article
                      key={model.id}
                      className="loom-row"
                      style={{ '--row-index': index }}
                    >
                      <div
                        className="loom-row__media"
                        onClick={() => onSelectModel(model.id)}
                      >
                        <img
                          src={model.image}
                          alt={model.imageAlt}
                          className="loom-row__img"
                          loading={index < 2 ? 'eager' : 'lazy'}
                          decoding="sync"
                        />
                      </div>

                      <div className="loom-row__content">
                        <div className="loom-row__info">
                          <span className="loom-row__index">{model.code}</span>
                          <h2 className="loom-row__title">
                            {model.displayTitle}
                          </h2>
                          <p className="loom-row__desc">
                            {model.shortDescription}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="loom-row__arrow-btn"
                          onClick={() => onSelectModel(model.id)}
                          aria-label={`View details for ${model.displayTitle}`}
                        >
                          <GoldArrowIcon />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
