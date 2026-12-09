import React from 'react';

const ABOUT_SECTIONS = [
  {
    id: 'about-company',
    heading: 'About Ashoka Power Looms',
    bullets: [
      'Welcome to Ashoka Power Looms, a premier textile machinery manufacturer based in Pethampatti, Salem, Tamil Nadu.',
      'Backed by over 10 years of established company experience, we specialize in engineering and manufacturing high-performance Shuttle Power Looms, Rapier Shuttleless Looms, and High-Speed Cam-Type Electronic Jacquards tailored to modern weaving demands.',
    ],
  },
  {
    id: 'leadership-expertise',
    heading: 'Leadership & Technical Expertise',
    bullets: [
      'Ashoka Power Looms is led by two dedicated founders—Proprietor Mr. Selvam and Mr. Raja.',
      <>
        Both leaders bring{' '}
        <strong className="corp-about-editorial__highlight">
          25+ years of hands-on technical and service experience in the textile
          machinery industry.
        </strong>
      </>,
      'Because they personally understand and oversee every stage of fabrication, assembly, and machine maintenance, we are able to strictly assure top-tier build quality and reliable performance in every machine we deliver.',
    ],
  },
  {
    id: 'in-house-manufacturing',
    heading: '100% In-House Manufacturing',
    bullets: [
      'Unlike conventional assemblers who rely on outsourced parts, we believe in complete manufacturing control.',
      'Every frame and critical component is precision CNC laser-cut, drilled, and CNC-turned directly at our own factory facility before final assembly.',
      'Using only genuine, branded spares and our own trusted ASHOKA modules, we ensure every machine delivers vibration-free speed, durability, and consistent fabric quality.',
    ],
  },
  {
    id: 'complete-weaving-solutions',
    heading: 'Complete Weaving Solutions',
    bullets: [
      'At Ashoka Power Looms, we provide a complete weaving setup—supplying everything from the main machinery to essential accessories like Thandi sets and weight stone sets under one roof—backed by prompt technical service and reliable spare parts support.',
    ],
  },
];

export default function AboutPage() {
  return (
    <section
      id="about"
      className="corp-section corp-about scroll-section scroll-section--full"
      aria-labelledby="about-heading"
    >
      <div className="corp-container">
        <div className="corp-about-editorial">
          <header className="corp-about-editorial__header">
            <span className="corp-eyebrow">About Us</span>
            <h2 id="about-heading" className="corp-section-title">
              About <span className="text-green">Us</span>
            </h2>
          </header>

          <div className="corp-about-editorial__sections">
            {ABOUT_SECTIONS.map((section) => (
              <div key={section.id} className="corp-about-editorial__group">
                <h3 className="corp-about-editorial__heading">
                  {section.heading}
                </h3>
                <ul className="corp-about-editorial__list">
                  {section.bullets.map((point, index) => (
                    <li
                      key={`${section.id}-${index}`}
                      className="corp-about-editorial__item"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
