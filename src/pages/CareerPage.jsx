import React, { useState } from 'react';
import {
  Briefcase,
  Wrench,
  ShieldCheck,
  AlertCircle,
  Phone,
  MapPin,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import {
  COMPANY,
  CONTACTS,
  GOOGLE_MAPS_DIRECTIONS_URL,
} from '../data/companyData';
import '../styles/career.css';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  position: '',
  qualification: '',
  experience: '',
  introduction: '',
};

export default function CareerPage({ onNavigate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedSubmission, setValidatedSubmission] = useState(null);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.mobile.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.position.trim()) {
      next.position = 'Please specify the position or area you are interested in.';
    }
    if (!form.qualification.trim()) {
      next.qualification = 'Please enter your educational qualification.';
    }
    if (!form.experience.trim()) {
      next.experience = 'Please describe your experience (or enter Fresher).';
    }
    if (!form.introduction.trim() || form.introduction.trim().length < 15) {
      next.introduction =
        'Please write a short introduction (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setValidatedSubmission(null);
      return;
    }

    // Structured payload ready for future secure backend endpoint.
    // No backend service is connected yet, so no false success is shown.
    setValidatedSubmission({
      fullName: form.fullName.trim(),
      position: form.position.trim(),
    });
  };

  return (
    <div className="career-page">
      {/* HERO */}
      <section className="career-hero" aria-labelledby="career-hero-heading">
        <div className="corp-container career-hero__grid">
          <div className="career-hero__copy">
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
                Career
              </span>
            </nav>

            <span className="corp-eyebrow corp-eyebrow--gold">
              Careers at Ashoka Power Looms — Page 04 of 05
            </span>

            <h1 id="career-hero-heading" className="career-hero__title">
              Join the{' '}
              <span className="career-hero__title-gold">
                Ashoka Power Looms
              </span>{' '}
              Team
            </h1>

            <p className="career-hero__subtitle">
              Career opportunities in textile machinery manufacturing at our
              in-house plant in Sivathapuram, Salem District, Tamil Nadu.
            </p>
          </div>

          <div className="career-hero__visual">
            <figure className="career-hero__figure">
              <picture>
                <source srcSet={COMPANY.heroFactoryWebp} type="image/webp" />
                <img
                  src={COMPANY.heroFactoryFallback}
                  alt="Ashoka Power Looms manufacturing plant floor in Salem District"
                  width={1024}
                  height={768}
                  className="career-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 1 & 2: WORKING WITH US + CAREER OPPORTUNITIES */}
      <section className="corp-section career-overview">
        <div className="corp-container career-overview__grid">
          <article className="career-info-card">
            <div className="career-info-card__icon" aria-hidden="true">
              <Wrench size={22} strokeWidth={2.2} />
            </div>
            <h2>Working With Us</h2>
            <p>
              At Ashoka Power Looms, every frame and component is laser-cut,
              drilled, and CNC-turned right at our own plant in Sivathapuram,
              Salem District before final assembly. Team members work directly
              with precision textile weaving machinery, including Rapier Looms
              and High-Speed Cam Drive Electronic Jacquards built with our own
              &apos;ASHOKA&apos; branded modules.
            </p>
          </article>

          <article className="career-info-card">
            <div className="career-info-card__icon" aria-hidden="true">
              <Briefcase size={22} strokeWidth={2.2} />
            </div>
            <h2>Career Opportunities</h2>
            <p>
              We welcome enquiries from skilled technicians, machine operators,
              assembly specialists, engineers, and motivated freshers interested
              in textile machinery manufacturing. Share your background below or
              contact our plant management directly to enquire about current
              employment opportunities.
            </p>
          </article>
        </div>
      </section>

      {/* SECTION 3 & 4: CAREER APPLICATION FORM + DIRECT CONTACT SIDEBAR */}
      <section
        id="career-application"
        className="corp-section career-apply"
        aria-labelledby="career-form-heading"
      >
        <div className="corp-container career-apply__grid">
          {/* Application Form (7 Fields — No File/Resume Upload) */}
          <div className="career-form-card">
            <h2 id="career-form-heading" className="career-form-card__title">
              Career Application Form
            </h2>
            <p className="career-form-card__sub">
              Complete the seven fields below with your contact details,
              qualifications, experience, and a brief introduction.
            </p>

            <form
              className="corp-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="corp-form__row">
                <div className="corp-form__field">
                  <label htmlFor="career-name" className="corp-form__label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className={`corp-form__input ${
                      errors.fullName ? 'is-invalid' : ''
                    }`}
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  />
                  {errors.fullName && (
                    <p className="corp-form__error" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="corp-form__field">
                  <label htmlFor="career-mobile" className="corp-form__label">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-mobile"
                    name="mobile"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    className={`corp-form__input ${
                      errors.mobile ? 'is-invalid' : ''
                    }`}
                    value={form.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                  />
                  {errors.mobile && (
                    <p className="corp-form__error" role="alert">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              <div className="corp-form__row">
                <div className="corp-form__field">
                  <label htmlFor="career-email" className="corp-form__label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="yourname@example.com"
                    className={`corp-form__input ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                  />
                  {errors.email && (
                    <p className="corp-form__error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="corp-form__field">
                  <label htmlFor="career-position" className="corp-form__label">
                    Position Interested In <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-position"
                    name="position"
                    type="text"
                    required
                    placeholder="e.g. CNC Turning, Assembly, Service, Office"
                    className={`corp-form__input ${
                      errors.position ? 'is-invalid' : ''
                    }`}
                    value={form.position}
                    onChange={(e) => handleFieldChange('position', e.target.value)}
                  />
                  {errors.position && (
                    <p className="corp-form__error" role="alert">
                      {errors.position}
                    </p>
                  )}
                </div>
              </div>

              <div className="corp-form__row">
                <div className="corp-form__field">
                  <label
                    htmlFor="career-qualification"
                    className="corp-form__label"
                  >
                    Educational Qualification <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-qualification"
                    name="qualification"
                    type="text"
                    required
                    placeholder="e.g. ITI, Diploma, B.E., Degree"
                    className={`corp-form__input ${
                      errors.qualification ? 'is-invalid' : ''
                    }`}
                    value={form.qualification}
                    onChange={(e) =>
                      handleFieldChange('qualification', e.target.value)
                    }
                  />
                  {errors.qualification && (
                    <p className="corp-form__error" role="alert">
                      {errors.qualification}
                    </p>
                  )}
                </div>

                <div className="corp-form__field">
                  <label
                    htmlFor="career-experience"
                    className="corp-form__label"
                  >
                    Experience <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-experience"
                    name="experience"
                    type="text"
                    required
                    placeholder="e.g. Fresher or 3 years in machinery assembly"
                    className={`corp-form__input ${
                      errors.experience ? 'is-invalid' : ''
                    }`}
                    value={form.experience}
                    onChange={(e) =>
                      handleFieldChange('experience', e.target.value)
                    }
                  />
                  {errors.experience && (
                    <p className="corp-form__error" role="alert">
                      {errors.experience}
                    </p>
                  )}
                </div>
              </div>

              <div className="corp-form__field">
                <label htmlFor="career-intro" className="corp-form__label">
                  Short Introduction <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="career-intro"
                  name="introduction"
                  rows={4}
                  required
                  placeholder="Briefly describe your technical skills, background, and interest in joining Ashoka Power Looms."
                  className={`corp-form__input corp-form__textarea ${
                    errors.introduction ? 'is-invalid' : ''
                  }`}
                  value={form.introduction}
                  onChange={(e) =>
                    handleFieldChange('introduction', e.target.value)
                  }
                />
                {errors.introduction && (
                  <p className="corp-form__error" role="alert">
                    {errors.introduction}
                  </p>
                )}
              </div>

              <button type="submit" className="corp-btn corp-btn--primary">
                <span>Submit Application</span>
              </button>

              {/* Honest Backend-Required Notice (No Fake Successful Submission) */}
              {validatedSubmission && (
                <div
                  className="corp-form__notice"
                  role="status"
                  aria-live="polite"
                >
                  <div className="corp-form__notice-head">
                    <AlertCircle size={18} strokeWidth={2.2} aria-hidden="true" />
                    <strong>
                      Application validated — backend submission service required
                    </strong>
                  </div>
                  <p>
                    Thank you, <strong>{validatedSubmission.fullName}</strong>.
                    All required application fields for{' '}
                    <strong>{validatedSubmission.position}</strong> passed
                    validation. However, this website does not yet have a
                    configured server-side submission backend, so your details
                    have <strong>not been transmitted or stored</strong>.
                  </p>
                  <p>
                    Please contact our plant management directly by phone or
                    visit our Sivathapuram, Salem facility to follow up on
                    career opportunities.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Right Sidebar: Plant Contact Info & Application Note */}
          <aside className="career-sidebar" aria-label="Plant Contact Information">
            <div className="career-sidebar__card">
              <h3 className="career-sidebar__title">Direct Plant Contact</h3>
              <p className="career-sidebar__text">
                For employment enquiries at our Sivathapuram plant, contact:
              </p>

              <div className="career-sidebar__contacts">
                {CONTACTS.map((c) => (
                  <a
                    key={c.id}
                    href={c.telHref}
                    className="career-sidebar__phone"
                  >
                    <Phone size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>
                      <strong>{c.name}</strong> – {c.phoneDisplay}
                    </span>
                  </a>
                ))}
              </div>

              <div className="career-sidebar__address">
                <MapPin size={17} strokeWidth={2.2} aria-hidden="true" />
                <address>{COMPANY.addressLines.join(' ')}</address>
              </div>

              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="corp-btn corp-btn--outline corp-btn--sm"
              >
                <span>Plant Directions on Google Maps</span>
              </a>
            </div>

            <div className="career-sidebar__card career-sidebar__card--privacy">
              <div className="career-sidebar__privacy-head">
                <ShieldCheck size={20} strokeWidth={2.2} aria-hidden="true" />
                <h3>Application Guidelines</h3>
              </div>
              <ul className="career-sidebar__list">
                <li>
                  <CheckCircle2 size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>Provide accurate mobile and email details for direct follow-up.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>Clearly mention your qualification, experience, and area of interest.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>Form structure is ready to connect to a secure backend submission API.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
