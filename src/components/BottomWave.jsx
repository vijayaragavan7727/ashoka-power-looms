import React from 'react';

/**
 * Layered flowing deep navy-blue wave with metallic gold ribbon accents,
 * reconstructed directly from ashoka-home-page-reference.png bottom geometry.
 */
export default function BottomWave() {
  return (
    <div className="bottom-wave" aria-hidden="true">
      <svg
        className="bottom-wave__svg"
        viewBox="0 0 328 138"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main front gold sweeping ribbon */}
          <linearGradient id="waveGoldMain" x1="0%" y1="30%" x2="100%" y2="70%">
            <stop offset="0%" stopColor="#ffe78c" />
            <stop offset="10%" stopColor="#f8b92e" />
            <stop offset="34%" stopColor="#e59a1e" />
            <stop offset="50%" stopColor="#fff0a3" />
            <stop offset="68%" stopColor="#d99622" />
            <stop offset="86%" stopColor="#f4c752" />
            <stop offset="100%" stopColor="#8d6218" stopOpacity="0.6" />
          </linearGradient>

          {/* Secondary right-rising gold edge highlight */}
          <linearGradient id="waveGoldBack" x1="35%" y1="80%" x2="100%" y2="12%">
            <stop offset="0%" stopColor="#c4851d" stopOpacity="0.35" />
            <stop offset="28%" stopColor="#f3be44" />
            <stop offset="58%" stopColor="#d9a133" />
            <stop offset="85%" stopColor="#f8d46b" />
            <stop offset="100%" stopColor="#e4ac36" />
          </linearGradient>

          {/* Back right-rising deep navy fold */}
          <linearGradient id="waveNavyBack" x1="45%" y1="15%" x2="98%" y2="95%">
            <stop offset="0%" stopColor="#051126" />
            <stop offset="38%" stopColor="#0b2045" />
            <stop offset="68%" stopColor="#030a18" />
            <stop offset="100%" stopColor="#01050d" />
          </linearGradient>

          {/* Front left-descending rich royal navy body */}
          <linearGradient id="waveNavyFront" x1="8%" y1="18%" x2="72%" y2="100%">
            <stop offset="0%" stopColor="#030916" />
            <stop offset="36%" stopColor="#081a3d" />
            <stop offset="58%" stopColor="#123470" />
            <stop offset="80%" stopColor="#05132b" />
            <stop offset="100%" stopColor="#01050e" />
          </linearGradient>

          {/* Diagonal silky highlight sheen across the navy wave crest */}
          <linearGradient id="waveNavySheen" x1="15%" y1="25%" x2="88%" y2="95%">
            <stop offset="0%" stopColor="#1e4f9c" stopOpacity="0" />
            <stop offset="32%" stopColor="#2860b8" stopOpacity="0.48" />
            <stop offset="54%" stopColor="#3c77cf" stopOpacity="0.35" />
            <stop offset="78%" stopColor="#11316b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#051126" stopOpacity="0" />
          </linearGradient>

          {/* Soft ambient gold glow behind the wave crest */}
          <radialGradient id="waveAmbientGlow" cx="50%" cy="62%" r="42%">
            <stop offset="0%" stopColor="#f7c548" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#d89624" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#d89624" stopOpacity="0" />
          </radialGradient>

          {/* Fine subtle woven/leather grain filter */}
          <filter id="waveGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.45"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feColorMatrix
              type="saturate"
              values="0"
              in="noise"
              result="monoNoise"
            />
            <feComponentTransfer in="monoNoise" result="softNoise">
              <feFuncA type="linear" slope="0.055" />
            </feComponentTransfer>
            <feComposite in="softNoise" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>

        {/* Subtle warm gold ambient reflection just above the wave intersection */}
        <ellipse cx="160" cy="84" rx="140" ry="38" fill="url(#waveAmbientGlow)" />

        {/* Layer 1: Back right-rising gold rim */}
        <path
          d="M118 76 C168 89 224 85 278 46 C298 32 314 20 328 11 L328 22 C311 33 294 46 274 59 C220 93 166 96 116 82 Z"
          fill="url(#waveGoldBack)"
        />

        {/* Layer 2: Back right-rising deep navy textured fold */}
        <path
          d="M126 81 C174 91 226 85 277 50 C297 37 313 25 328 16 L328 138 L120 138 Z"
          fill="url(#waveNavyBack)"
        />

        {/* Specular cool-blue highlight on the upper right rising wave edge */}
        <path
          d="M210 83 C248 69 286 45 328 17 L328 32 C292 56 254 78 214 89 Z"
          fill="#2d5ea6"
          fillOpacity="0.28"
        />

        {/* Layer 3: Front sweeping golden ribbon (thick left, gleaming center, sleek right) */}
        <path
          d="M0 30 C58 37 104 61 158 83 C208 103 266 105 328 89 L328 100 C268 109 206 108 152 91 C99 74 52 52 0 50 Z"
          fill="url(#waveGoldMain)"
        />

        {/* Secondary crisp specular white-gold highlight inside the ribbon */}
        <path
          d="M0 32 C56 39 102 63 156 85 C206 104 264 105 328 91 L328 94 C264 107 206 106 155 88 C101 66 56 43 0 36 Z"
          fill="#fff5bd"
          fillOpacity="0.42"
        />

        {/* Layer 4: Front sweeping deep navy wave body */}
        <path
          d="M0 50 C52 52 99 74 152 91 C206 108 268 109 328 98 L328 138 L0 138 Z"
          fill="url(#waveNavyFront)"
        />

        {/* Diagonal metallic royal-blue sheen along the foreground wave ridge */}
        <path
          d="M0 64 C56 71 106 94 168 112 C222 128 278 128 328 118 L328 138 L0 138 Z"
          fill="url(#waveNavySheen)"
        />

        {/* Subtle lower crease shadow for depth */}
        <path
          d="M0 98 C64 106 122 126 196 135 C244 139 290 136 328 130 L328 138 L0 138 Z"
          fill="#01050d"
          fillOpacity="0.62"
        />

        {/* Subtle tactile micro-grain over the navy folds */}
        <path
          d="M0 50 C52 52 99 74 152 91 C206 108 268 109 328 98 L328 138 L0 138 Z"
          fill="#ffffff"
          filter="url(#waveGrain)"
        />
      </svg>
    </div>
  );
}
