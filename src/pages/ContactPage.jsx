import React from 'react';
import { ArrowLeft } from 'lucide-react';
import ContactSection from '../components/ContactSection';

export default function ContactPage({ preselectedProduct, onNavigate }) {
  return (
    <div className="contact-page">
      <section className="contact-page-hero" aria-labelledby="contact-page-title">
        <div className="corp-container contact-page-hero__inner">
          <a
            href="/"
            className="contact-page-hero__back"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ type: 'section', target: 'home' });
            }}
          >
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <span className="corp-eyebrow corp-eyebrow--gold">
            Direct Business &amp; Plant Contact
          </span>

          <h1 id="contact-page-title" className="contact-page-hero__title">
            Contact <span className="career-hero__title-gold">Ashoka Power Looms</span>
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
