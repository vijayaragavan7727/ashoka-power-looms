import React from 'react';

const LOGO_SRC = '/images/ashoka-power-looms-full-logo.png';

/**
 * Mandatory Ashoka Power Looms circular emblem.
 * Preserves original aspect ratio, colors, and full circular integrity
 * across header, hero, and footer placements.
 */
export default function CompanyLogo({
  variant = 'hero',
  className = '',
  eager = true,
}) {
  const altText = 'Ashoka Power Looms Salem 636307 Official Emblem';

  return (
    <span
      className={`company-logo company-logo--${variant} ${className}`.trim()}
    >
      <img
        src={LOGO_SRC}
        alt={altText}
        className="company-logo__img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="sync"
        fetchPriority={eager ? 'high' : 'auto'}
        draggable={false}
      />
    </span>
  );
}
