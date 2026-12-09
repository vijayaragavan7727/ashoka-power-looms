import React from 'react';

export const OFFICIAL_LOGO_SRC = '/images/ashoka-official-logo.svg';

/**
 * Single reusable official Ashoka Power Looms circular logo component.
 * Uses the exact supplied official emblem across Header, Hero, Drawer, and Footer
 * with preserved aspect ratio, circular framing, and object-fit: contain.
 */
export default function CompanyLogo({
  variant = 'header',
  className = '',
  eager = true,
  decorative = false,
}) {
  return (
    <span
      className={`company-logo company-logo--${variant} ${className}`.trim()}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt={decorative ? '' : 'Ashoka Power Looms Official Logo'}
        width={1080}
        height={1080}
        className="company-logo__img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        aria-hidden={decorative ? 'true' : undefined}
        draggable={false}
      />
    </span>
  );
}
