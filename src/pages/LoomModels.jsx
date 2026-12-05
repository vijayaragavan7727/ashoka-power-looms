import React, { useState, useEffect } from 'react';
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
      width="16"
      height="16"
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

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    message: '',
  });

  useEffect(() => {
    setEnquiryOpen(false);
    setEnquirySubmitted(false);
    if (selectedModel) {
      setFormState({
        name: '',
        contact: '',
        message: `Interested in ${selectedModel.name} configuration details.`,
      });
    }
  }, [selectedModelId]);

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
              /* DEDICATED PRODUCT DETAIL VIEW */
              <section
                className="loom-detail"
                aria-labelledby="loom-detail-heading"
              >
                <button
                  type="button"
                  className="loom-detail__back"
                  onClick={() => onSelectModel(null)}
                >
                  <BackArrowIcon />
                  <span>Back to All Loom Models</span>
                </button>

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
                    <span className="loom-detail__code">
                      Model {selectedModel.code}
                    </span>
                    <h2
                      id="loom-detail-heading"
                      className="loom-detail__title"
                    >
                      {selectedModel.displayTitle}
                    </h2>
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

                    <div className="loom-detail__actions">
                      <button
                        type="button"
                        className="loom-detail__enquiry-btn"
                        onClick={() => {
                          setEnquiryOpen((prev) => !prev);
                          setEnquirySubmitted(false);
                        }}
                        aria-expanded={enquiryOpen}
                      >
                        {enquiryOpen
                          ? 'Hide Enquiry Form'
                          : `Enquire About ${selectedModel.name}`}
                      </button>
                    </div>

                    {enquiryOpen && (
                      <div className="loom-enquiry">
                        {enquirySubmitted ? (
                          <div
                            className="loom-enquiry__success"
                            role="status"
                            aria-live="polite"
                          >
                            <strong>Enquiry recorded for {selectedModel.name}.</strong>
                            <p>
                              Thank you, {formState.name}. Ashoka Power Looms
                              (Salem - 636307) will review your enquiry for{' '}
                              {selectedModel.name}.
                            </p>
                          </div>
                        ) : (
                          <form
                            className="loom-enquiry__form"
                            onSubmit={handleFormSubmit}
                          >
                            <div className="loom-enquiry__field">
                              <label htmlFor="enquiry-name">Your Name</label>
                              <input
                                id="enquiry-name"
                                type="text"
                                required
                                placeholder="Enter your full name"
                                value={formState.name}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    name: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="loom-enquiry__field">
                              <label htmlFor="enquiry-contact">
                                Phone or Email
                              </label>
                              <input
                                id="enquiry-contact"
                                type="text"
                                required
                                placeholder="Phone number or email address"
                                value={formState.contact}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    contact: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <div className="loom-enquiry__field">
                              <label htmlFor="enquiry-message">
                                Configuration Requirement
                              </label>
                              <textarea
                                id="enquiry-message"
                                rows={3}
                                value={formState.message}
                                onChange={(e) =>
                                  setFormState((s) => ({
                                    ...s,
                                    message: e.target.value,
                                  }))
                                }
                              />
                            </div>
                            <button
                              type="submit"
                              className="loom-enquiry__submit"
                            >
                              Send Product Enquiry
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick switcher to browse the other loom models */}
                <div className="loom-detail__other">
                  <h3 className="loom-detail__other-heading">
                    Explore Other Loom Models
                  </h3>
                  <div className="loom-detail__other-grid">
                    {LOOM_MODELS.filter((m) => m.id !== selectedModel.id).map(
                      (other) => (
                        <button
                          key={other.id}
                          type="button"
                          className="loom-detail__other-btn"
                          onClick={() => onSelectModel(other.id)}
                        >
                          <span className="loom-detail__other-code">
                            {other.code}
                          </span>
                          <span className="loom-detail__other-name">
                            {other.name}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              </section>
            ) : (
              /* FOUR VERTICALLY STACKED PRODUCT ROWS */
              <section
                className="looms-catalogue"
                aria-label="Loom Models Catalogue"
              >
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
