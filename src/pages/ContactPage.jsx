import React from 'react';
import { ChevronRight } from 'lucide-react';
import ContactSection from '../components/ContactSection';

export default function ContactPage({ preselectedProduct, onNavigate }) {
  return (
    <div className="contact-page">
      <section className="contact-page-hero" aria-labelledby="contact-page-title">
        <div className="corp-container contact-page-hero__inner">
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
              Contact Us
            </span>
          </nav>

          <span className="corp-eyebrow corp-eyebrow--gold">
            Direct Business &amp; Plant Contact — Page 05 of 05
          </span>

          <h1 id="contact-page-title" className="contact-page-hero__title">
            Contact{' '}
            <span className="career-hero__title-gold">Ashoka Power Looms</span>
          </h1>

          <p className="contact-page-hero__sub">
            Reach C. Selvam or C. Raja directly by phone or WhatsApp, view GPay
            and GSTIN details, or get driving directions to our Sivathapuram,
            Salem plant.
          </p>
        </div>
      </section>

      <ContactSection preselectedProduct={preselectedProduct} />
    </div>
  );
}
