import React, { useId } from 'react';

export default function GoldDivider({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const leftId = `goldLineLeft-${uid}`;
  const rightId = `goldLineRight-${uid}`;
  const ornId = `goldOrnament-${uid}`;

  return (
    <div
      className={`gold-divider ${className}`.trim()}
      aria-hidden="true"
    >
      <svg
        className="gold-divider__svg"
        viewBox="0 0 240 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={leftId}
            gradientUnits="userSpaceOnUse"
            x1="4"
            y1="14"
            x2="84"
            y2="14"
          >
            <stop offset="0%" stopColor="#d4a02c" stopOpacity="0" />
            <stop offset="32%" stopColor="#e5b842" stopOpacity="0.58" />
            <stop offset="82%" stopColor="#f9df7b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#e6b73d" stopOpacity="1" />
          </linearGradient>
          <linearGradient
            id={rightId}
            gradientUnits="userSpaceOnUse"
            x1="156"
            y1="14"
            x2="236"
            y2="14"
          >
            <stop offset="0%" stopColor="#e6b73d" stopOpacity="1" />
            <stop offset="18%" stopColor="#f9df7b" stopOpacity="0.96" />
            <stop offset="68%" stopColor="#e5b842" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#d4a02c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={ornId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff1a6" />
            <stop offset="48%" stopColor="#eab83e" />
            <stop offset="100%" stopColor="#b9831a" />
          </linearGradient>
        </defs>

        {/* Left fading horizontal bar */}
        <path
          d="M4 14 L84 14"
          stroke={`url(#${leftId})`}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        {/* Right fading horizontal bar */}
        <path
          d="M156 14 L236 14"
          stroke={`url(#${rightId})`}
          strokeWidth="1.65"
          strokeLinecap="round"
        />

        {/* Flanking gold beads */}
        <circle cx="85" cy="14" r="1.9" fill={`url(#${ornId})`} />
        <circle cx="155" cy="14" r="1.9" fill={`url(#${ornId})`} />

        {/* Left ornamental teardrop loop */}
        <path
          d="M89 14 C93 9.2 101 9.2 105.5 14 C101 18.8 93 18.8 89 14 Z"
          stroke={`url(#${ornId})`}
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        {/* Right ornamental teardrop loop */}
        <path
          d="M151 14 C147 9.2 139 9.2 134.5 14 C139 18.8 147 18.8 151 14 Z"
          stroke={`url(#${ornId})`}
          strokeWidth="1.55"
          strokeLinejoin="round"
        />

        {/* Central symmetrical filigree centerpiece */}
        <path
          d="M120 3.2 C122.4 7.2 125.6 9.8 128.8 14 C125.6 18.2 122.4 20.8 120 24.8 C117.6 20.8 114.4 18.2 111.2 14 C114.4 9.8 117.6 7.2 120 3.2 Z"
          stroke={`url(#${ornId})`}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Inner filigree scroll curls */}
        <path
          d="M111.5 9.2 C108.5 8.5 107.8 11.4 109.6 14 C107.8 16.6 108.5 19.5 111.5 18.8"
          stroke={`url(#${ornId})`}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M128.5 9.2 C131.5 8.5 132.2 11.4 130.4 14 C132.2 16.6 131.5 19.5 128.5 18.8"
          stroke={`url(#${ornId})`}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        {/* Central inner jewel */}
        <path
          d="M120 9.6 L122.6 14 L120 18.4 L117.4 14 Z"
          stroke={`url(#${ornId})`}
          strokeWidth="1.25"
          fill="#071528"
        />
        <circle cx="120" cy="14" r="1.05" fill="#fff0a2" />
      </svg>
    </div>
  );
}
