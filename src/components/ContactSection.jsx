import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  ExternalLink,
  Smartphone,
  ShieldCheck,
  AlertCircle,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  COMPANY,
  CONTACTS,
  ALL_PRODUCTS,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_VIEW_URL,
} from '../data/companyData';

export default function ContactSection({ preselectedProduct = '' }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    product: preselectedProduct || 'Rapier Looms',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({
        ...prev,
        product: preselectedProduct,
        message:
          prev.message ||
          `I would like details and quotation information for ${preselectedProduct}.`,
      }));
      setValidatedPayload(null);
    }
  }, [preselectedProduct]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/[^\d]/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Please enter a short description of your requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setValidatedPayload(null);
      return;
    }

    setValidatedPayload({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      product: form.product,
      message: form.message.trim(),
    });
  };

  const whatsappEnquiryHref = validatedPayload
    ? `${CONTACTS[0].whatsappHref}?text=${encodeURIComponent(
        `Hello Ashoka Power Looms,\nName: ${validatedPayload.fullName}\nPhone: ${validatedPayload.phone}\nProduct: ${validatedPayload.product}\nEnquiry: ${validatedPayload.message}`
      )}`
    : CONTACTS[0].whatsappHref;

  return (
    <section
      id="contact"
      className="corp-section corp-contact"
      aria-labelledby="contact-heading"
    >
      <div className="corp-container">
        <div className="corp-section-head">
          <span className="corp-eyebrow">Contact Us</span>
          <h2 id="contact-heading" className="corp-section-title">
            Connect with <span className="text-green">{COMPANY.displayName}</span>
          </h2>
          <p className="corp-section-sub">
            Reach our management team directly for Rapier Looms, Electronic
            Jacquard specifications, complete weaving setups, and plant visits.
          </p>
        </div>

        <div className="corp-contact__grid">
          {/* LEFT COLUMN: Verified Business Contact Details, WhatsApp, Call, GPay, Address & Maps */}
          <div className="corp-contact__details">
            {/* Contact Persons */}
            <div className="corp-contact__people">
              {CONTACTS.map((person) => (
                <article key={person.id} className="corp-person-card">
                  <div className="corp-person-card__top">
                    <div>
                      <h3 className="corp-person-card__name">{person.name}</h3>
                      <a
                        href={person.telHref}
                        className="corp-person-card__number"
                      >
                        {person.phoneDisplay}
                      </a>
                    </div>
                    <div className="corp-person-card__gpay">
                      <Smartphone size={14} strokeWidth={2.2} aria-hidden="true" />
                      <span>GPay: {person.gpayDisplay}</span>
                    </div>
                  </div>

                  <div className="corp-person-card__actions">
                    <a
                      href={person.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="corp-btn corp-btn--whatsapp corp-btn--sm"
                    >
                      <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={person.telHref}
                      className="corp-btn corp-btn--navy corp-btn--sm"
                    >
                      <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Plant Address + GSTIN + Verified Google Maps Directions */}
            <div className="corp-address-card">
              <div className="corp-address-card__head">
                <div className="corp-address-card__pin">
                  <MapPin size={22} strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="corp-address-card__title">
                    {COMPANY.name} — Plant Address
                  </h3>
                  <address className="corp-address-card__lines">
                    {COMPANY.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="corp-address-card__gstin">
                <ShieldCheck size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>
                  <strong>GSTIN:</strong> {COMPANY.gstin}
                </span>
              </div>

              <div className="corp-address-card__maps">
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn--green corp-btn--sm"
                  aria-label="Open Google Maps driving directions to Ashoka Power Looms"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
                </a>

                <a
                  href={GOOGLE_MAPS_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn--outline corp-btn--sm"
                  aria-label="View Ashoka Power Looms on Google Maps"
                >
                  <span>View on Maps</span>
                  <ExternalLink size={15} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Validated Contact Enquiry Form */}
          <div className="corp-contact__form-card">
            <h3 className="corp-form__title">Machine &amp; Business Enquiry</h3>
            <p className="corp-form__subtitle">
              Fill in your details below to prepare a structured machinery
              enquiry for our Salem manufacturing team.
            </p>

            <form
              className="corp-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="corp-form__field">
                <label htmlFor="contact-name" className="corp-form__label">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={`corp-form__input ${
                    errors.fullName ? 'is-invalid' : ''
                  }`}
                  value={form.fullName}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, fullName: e.target.value }));
                    setErrors((err) => ({ ...err, fullName: '' }));
                  }}
                />
                {errors.fullName && (
                  <p className="corp-form__error" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="corp-form__row">
                <div className="corp-form__field">
                  <label htmlFor="contact-phone" className="corp-form__label">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. 98765 43210"
                    className={`corp-form__input ${
                      errors.phone ? 'is-invalid' : ''
                    }`}
                    value={form.phone}
                    onChange={(e) => {
                      setForm((s) => ({ ...s, phone: e.target.value }));
                      setErrors((err) => ({ ...err, phone: '' }));
                    }}
                  />
                  {errors.phone && (
                    <p className="corp-form__error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="corp-form__field">
                  <label htmlFor="contact-product" className="corp-form__label">
                    Machine Interest
                  </label>
                  <select
                    id="contact-product"
                    name="product"
                    className="corp-form__input"
                    value={form.product}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, product: e.target.value }))
                    }
                  >
                    {ALL_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.code} – {p.name}
                        {p.specValue ? ` (${p.specValue})` : ''}
                      </option>
                    ))}
                    <option value="Complete Weaving Setup / General Enquiry">
                      Complete Weaving Setup / General Enquiry
                    </option>
                  </select>
                </div>
              </div>

              <div className="corp-form__field">
                <label htmlFor="contact-message" className="corp-form__label">
                  Requirement Details <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share required width, hook configuration, or enquiry details..."
                  className={`corp-form__input corp-form__textarea ${
                    errors.message ? 'is-invalid' : ''
                  }`}
                  value={form.message}
                  onChange={(e) => {
                    setForm((s) => ({ ...s, message: e.target.value }));
                    setErrors((err) => ({ ...err, message: '' }));
                  }}
                />
                {errors.message && (
                  <p className="corp-form__error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="corp-btn corp-btn--primary">
                <Send size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Validate &amp; Prepare Enquiry</span>
              </button>

              {validatedPayload && (
                <div
                  className="corp-form__notice"
                  role="status"
                  aria-live="polite"
                >
                  <div className="corp-form__notice-head">
                    <AlertCircle size={18} strokeWidth={2.2} aria-hidden="true" />
                    <strong>
                      Enquiry validated — backend email service not yet connected
                    </strong>
                  </div>
                  <p>
                    This website currently runs without a configured server-side
                    form submission endpoint, so your message has not been
                    emailed automatically. Send your prepared enquiry instantly
                    via WhatsApp or call our team directly:
                  </p>
                  <div className="corp-form__notice-actions">
                    <a
                      href={whatsappEnquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="corp-btn corp-btn--whatsapp corp-btn--sm"
                    >
                      <MessageCircle size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>Send via WhatsApp ({CONTACTS[0].name})</span>
                    </a>
                    <a
                      href={CONTACTS[0].telHref}
                      className="corp-btn corp-btn--outline corp-btn--sm"
                    >
                      <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>Call {CONTACTS[0].phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
