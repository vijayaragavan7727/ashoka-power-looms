import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

const SHUTTLE_MODELS = [
  {
    number: '1',
    name: 'Under Pick Looms (1x2, 1x4)',
    description:
      'Engineered for smooth, high-precision weaving of wider fabrics and intricate patterns.',
  },
  {
    number: '2',
    name: 'Pick & Pick Looms (2x2, 4x4)',
    description:
      'Built for multi-color weft insertion and complex designs with exceptional speed and accuracy.',
  },
  {
    number: '3',
    name: '7 Shuttle Loom',
    description:
      'Heavy-duty construction tailored for specialized multi-shuttle fabric production.',
  },
];

const SHUTTLE_ADDONS = [
  'Manual Picks Reed System',
  'Electronic Picks Reed System',
  'Smart Control System (Smart Loom)',
];

const SHUTTLE_IMAGES = [
  {
    webp: '/images/looms/loom-1x2.webp',
    fallback: '/images/looms/loom-1x2.png',
    width: 800,
    height: 608,
    alt: 'Ashoka Power Looms Shuttle Loom — Front mechanical view',
  },
  {
    webp: '/images/looms/loom-1x4-under-pick.webp',
    fallback: '/images/looms/loom-1x4-under-pick.png',
    width: 800,
    height: 608,
    alt: 'Ashoka Power Looms Shuttle Loom — Drive-side view with motor and flywheel',
  },
];

export default function ProductsPage({ onProductEnquiry, onNavigate }) {
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return undefined;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="products-page">
      {/* Page Header with Breadcrumb */}
      <section className="corp-page-hero" aria-labelledby="products-heading">
        <div className="prod-container corp-page-hero__inner">
          <nav className="corp-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="corp-breadcrumb__link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ type: 'route', target: '/', path: '/' });
              }}
            >
              Home
            </a>
            <ChevronRight
              size={14}
              strokeWidth={2.2}
              className="corp-breadcrumb__sep"
              aria-hidden="true"
            />
            <span className="corp-breadcrumb__current" aria-current="page">
              Products
            </span>
          </nav>

          <span className="corp-eyebrow corp-eyebrow--gold">
            Product Catalogue — Page 02 of 05
          </span>

          <h1 id="products-heading" className="corp-page-hero__title">
            OUR <span className="corp-page-hero__gold">WEAVING MACHINERY</span>
          </h1>

          <p className="corp-page-hero__sub">
            Precision-engineered looms, manufactured 100% in-house under one
            roof.
          </p>
        </div>
      </section>

      {/* Three Widescreen Horizontal Industrial Product Sections */}
      <section
        id="products"
        className="prod-showcase"
        aria-label="Ashoka Power Looms Machinery Catalogue"
      >
        <div className="prod-container prod-showcase__stack">
          {/* ================================================================
              PRODUCT 01 — SHUTTLE LOOMS (Two vertically stacked photos LEFT)
              ================================================================ */}
          <article
            id="shuttle-loom"
            className="prod-row"
            aria-labelledby="shuttle-looms-title"
          >
            <div className="prod-row__media prod-row__media--stacked">
              {SHUTTLE_IMAGES.map((img, index) => (
                <figure key={img.webp} className="prod-row__photo-frame">
                  <picture>
                    <source srcSet={img.webp} type="image/webp" />
                    <img
                      src={img.fallback}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      className="prod-row__img"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                  </picture>
                </figure>
              ))}
            </div>

            <div className="prod-row__info">
              <div className="prod-row__header">
                <span className="prod-row__code">Product 01</span>
                <h2 id="shuttle-looms-title" className="prod-row__title">
                  SHUTTLE LOOMS
                </h2>
              </div>

              <div className="prod-row__block">
                <h3 className="prod-row__subheading">Available Models:</h3>
                <ol className="prod-models-list">
                  {SHUTTLE_MODELS.map((model) => (
                    <li key={model.number} className="prod-models-list__item">
                      <span
                        className="prod-models-list__num"
                        aria-hidden="true"
                      >
                        {model.number}
                      </span>
                      <div className="prod-models-list__content">
                        <h4 className="prod-models-list__name">{model.name}</h4>
                        <p className="prod-models-list__desc">
                          {model.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="prod-row__addons">
                <h3 className="prod-row__subheading">
                  Advanced Add-on Systems (Customizable):
                </h3>
                <ul className="prod-addons-list">
                  {SHUTTLE_ADDONS.map((addon) => (
                    <li key={addon} className="prod-addons-list__item">
                      <CheckCircle2
                        size={18}
                        strokeWidth={2.2}
                        className="prod-addons-list__icon"
                        aria-hidden="true"
                      />
                      <span>{addon}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prod-row__footer">
                <button
                  type="button"
                  className="corp-btn corp-btn--primary"
                  onClick={() => onProductEnquiry('Shuttle Loom')}
                >
                  <span>Enquire About Shuttle Looms</span>
                  <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* ================================================================
              PRODUCT 02 — RAPIER LOOMS (Single photo LEFT, Description RIGHT)
              ================================================================ */}
          <article
            id="rapier-looms"
            className="prod-row"
            aria-labelledby="rapier-looms-title"
          >
            <div className="prod-row__media">
              <figure className="prod-row__photo-frame prod-row__photo-frame--single">
                <picture>
                  <source
                    srcSet="/images/looms/loom-2x2.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/looms/loom-2x2.png"
                    alt="Ashoka Power Looms Rapier Loom complete weaving setup (150 cm to 300 cm Width)"
                    width={800}
                    height={608}
                    className="prod-row__img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
            </div>

            <div className="prod-row__info">
              <div className="prod-row__header">
                <span className="prod-row__code">Product 02</span>
                <h2 id="rapier-looms-title" className="prod-row__title">
                  RAPIER LOOMS
                </h2>
              </div>

              <div className="prod-row__spec-band">
                <span className="prod-row__spec-label">Available Sizes:</span>
                <strong className="prod-row__spec-value">
                  150 cm to 300 cm Width.
                </strong>
              </div>

              <div className="prod-row__desc">
                <p>
                  Built exclusively using genuine, branded spares and
                  precision-machined parts for smooth, high-speed, and
                  vibration-free operation.
                </p>
                <p>
                  No need to source loom accessories separately — we provide a
                  complete weaving setup including all essential parts and
                  fittings under one roof.
                </p>
              </div>

              <div className="prod-row__footer">
                <button
                  type="button"
                  className="corp-btn corp-btn--primary"
                  onClick={() => onProductEnquiry('Rapier Looms')}
                >
                  <span>Enquire About Rapier Looms</span>
                  <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* ================================================================
              PRODUCT 03 — ELECTRONIC JACQUARD (Photo LEFT, Description RIGHT)
              ================================================================ */}
          <article
            id="electronic-jacquard"
            className="prod-row"
            aria-labelledby="electronic-jacquard-title"
          >
            <div className="prod-row__media">
              <figure className="prod-row__photo-frame prod-row__photo-frame--single">
                <picture>
                  <source
                    srcSet="/images/looms/loom-4x4-pick-pick.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/looms/loom-4x4-pick-pick.png"
                    alt="Ashoka Power Looms High-Speed Cam Drive Electronic Jacquard machine with ASHOKA-branded modules"
                    width={800}
                    height={608}
                    className="prod-row__img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
            </div>

            <div className="prod-row__info">
              <div className="prod-row__header">
                <span className="prod-row__code">Product 03</span>
                <h2 id="electronic-jacquard-title" className="prod-row__title">
                  ELECTRONIC JACQUARD
                </h2>
              </div>

              <div className="prod-row__spec-band">
                <span className="prod-row__spec-label">Available Hooks:</span>
                <strong className="prod-row__spec-value">
                  960, 1280, 1536, up to 5,120 Hooks.
                </strong>
              </div>

              <div className="prod-row__desc">
                <p>
                  High-Speed Cam Drive Machine, precision-engineered for smooth,
                  vibration-free high-speed weaving.
                </p>
                <p>
                  Built with our own ASHOKA-branded modules for reliable
                  performance and easy service.
                </p>
              </div>

              <div className="prod-row__footer">
                <button
                  type="button"
                  className="corp-btn corp-btn--primary"
                  onClick={() => onProductEnquiry('Electronic Jacquard')}
                >
                  <span>Enquire About Electronic Jacquard</span>
                  <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
