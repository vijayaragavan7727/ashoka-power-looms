import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { MACHINERY_PRODUCTS } from '../data/companyData';

function ProductCard({ product, onProductEnquiry }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const hasGallery = product.images.length > 1;
  const activeImage = product.images[activePhotoIndex] || product.images[0];

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <article
      id={product.id}
      className="corp-product-card corp-product-card--three reveal is-visible"
    >
      {/* Pure #FFFFFF White Studio Image Container */}
      <div className="corp-product-card__media corp-product-card__media--studio">
        <span className="corp-product-card__code">Product {product.code}</span>

        <div className="corp-product-stage">
          <picture key={activeImage.src}>
            <source srcSet={activeImage.src} type="image/webp" />
            <img
              src={activeImage.fallback}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className="corp-product-card__img corp-product-card__img--fade"
              loading={product.code === '01' ? 'eager' : 'lazy'}
              decoding="async"
            />
          </picture>
        </div>

        {/* Two-View Interactive Gallery Switcher (for Shuttle Loom) */}
        {hasGallery && (
          <div
            className="corp-gallery-bar"
            role="group"
            aria-label={`${product.name} photograph views`}
          >
            <button
              type="button"
              className="corp-gallery-nav-btn"
              onClick={handlePrevPhoto}
              aria-label={`Previous ${product.name} view`}
            >
              <ChevronLeft size={15} strokeWidth={2.3} aria-hidden="true" />
            </button>

            <div className="corp-gallery-thumbs" role="tablist">
              {product.images.map((img, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${product.name} ${img.label}`}
                    className={`corp-gallery-thumb ${
                      isSelected ? 'is-active' : ''
                    }`}
                    onClick={() => setActivePhotoIndex(idx)}
                  >
                    <img
                      src={img.thumb || img.src}
                      alt=""
                      width={200}
                      height={152}
                      className="corp-gallery-thumb__img"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="corp-gallery-thumb__label">
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="corp-gallery-nav-btn"
              onClick={handleNextPhoto}
              aria-label={`Next ${product.name} view`}
            >
              <ChevronRight size={15} strokeWidth={2.3} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Product Body */}
      <div className="corp-product-card__body">
        <h2 className="corp-product-card__title">{product.name}</h2>

        <div className="corp-product-card__spec">
          <span className="corp-product-card__spec-label">
            {product.specLabel}:
          </span>{' '}
          <strong className="corp-product-card__spec-value">
            {product.specValue}
          </strong>
        </div>

        <div className="corp-product-card__desc">
          {product.descriptions.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <ul className="corp-product-card__list">
          {product.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2
                size={16}
                strokeWidth={2.2}
                className="corp-product-card__check"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="corp-product-card__actions">
          <button
            type="button"
            className="corp-btn corp-btn--primary"
            onClick={() => onProductEnquiry(product.name)}
          >
            <span>Product Enquiry</span>
            <ArrowRight size={16} strokeWidth={2.3} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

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
      {/* Page Hero with Breadcrumb */}
      <section className="corp-page-hero" aria-labelledby="products-heading">
        <div className="corp-container corp-page-hero__inner">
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
            Shuttle Looms, Rapier Looms, and Electronic Jacquard systems
            engineered and manufactured 100% in-house under one roof.
          </p>
        </div>
      </section>

      {/* EXACT 3 CATEGORIES IN ORDER: 01 Shuttle Loom, 02 Rapier Looms, 03 Electronic Jacquard */}
      <section
        id="products"
        className="corp-section corp-products"
        aria-label="Ashoka Power Looms Machinery Catalogue"
      >
        <div className="corp-container">
          <div className="corp-machinery-grid">
            {MACHINERY_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductEnquiry={onProductEnquiry}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
