import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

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

export default function ProductsPage({ onProductEnquiry }) {
  return (
    <section
      id="products"
      className="prod-showcase scroll-section"
      aria-labelledby="products-heading"
    >
      <div className="prod-container">
        <div className="prod-showcase__head">
          <span className="corp-eyebrow">Product Catalogue</span>
          <h2 id="products-heading" className="corp-section-title">
            OUR <span className="text-green">WEAVING MACHINERY</span>
          </h2>
          <p className="prod-showcase__sub">
            Precision-engineered looms, manufactured 100% in-house under one
            roof.
          </p>
        </div>

        <div className="prod-showcase__stack">
          {/* PRODUCT 01 — SHUTTLE LOOMS */}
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
                      decoding="async"
                    />
                  </picture>
                </figure>
              ))}
            </div>

            <div className="prod-row__info">
              <div className="prod-row__header">
                <h3 id="shuttle-looms-title" className="prod-row__title">
                  SHUTTLE LOOMS
                </h3>
              </div>

              <div className="prod-row__block">
                <h4 className="prod-row__subheading">Available Models:</h4>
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
                        <h5 className="prod-models-list__name">{model.name}</h5>
                        <p className="prod-models-list__desc">
                          {model.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="prod-row__addons">
                <h4 className="prod-row__subheading">
                  Advanced Add-on Systems (Customizable):
                </h4>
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
                  onClick={() => onProductEnquiry('Shuttle Looms')}
                >
                  <span>Enquire About Shuttle Looms</span>
                  <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* PRODUCT 02 — RAPIER LOOMS */}
          <article
            id="rapier-looms"
            className="prod-row"
            aria-labelledby="rapier-looms-title"
          >
            <div className="prod-row__media">
              <figure className="prod-row__photo-frame prod-row__photo-frame--single">
                <picture>
                  <source
                    srcSet="/images/looms/rapier-loom-official.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/looms/rapier-loom-official.jpg"
                    alt="Ashoka Power Looms Rapier Loom complete weaving setup (150 cm to 300 cm Width)"
                    width={705}
                    height={1024}
                    className="prod-row__img prod-row__img--portrait"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
            </div>

            <div className="prod-row__info">
              <div className="prod-row__header">
                <h3 id="rapier-looms-title" className="prod-row__title">
                  RAPIER LOOMS
                </h3>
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

          {/* PRODUCT 03 — ELECTRONIC JACQUARD */}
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
                <h3 id="electronic-jacquard-title" className="prod-row__title">
                  ELECTRONIC JACQUARD
                </h3>
              </div>

              <div className="prod-row__spec-band">
                <span className="prod-row__spec-label">Available Hooks:</span>
                <strong className="prod-row__spec-value">
                  960, 1280, 1536, up to 5,184 Hooks.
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

              <div className="prod-row__callout">
                <p className="prod-row__callout-text">
                  Unlike conventional assemblers who rely on outsourced parts,
                  we believe in complete manufacturing control.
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
      </div>
    </section>
  );
}
