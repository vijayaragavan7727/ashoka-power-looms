import React from 'react';

export default function ScrollIndicator({ onClick }) {
  return (
    <button
      type="button"
      className="scroll-indicator"
      onClick={onClick}
      aria-label="Scroll down to company details"
    >
      <span className="scroll-indicator__pill" aria-hidden="true">
        <svg
          className="scroll-indicator__chevron"
          viewBox="0 0 14 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.2 2.4L7 7.2L11.8 2.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="scroll-indicator__label">Scroll Down</span>
    </button>
  );
}
