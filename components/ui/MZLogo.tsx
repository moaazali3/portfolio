import React from "react";

interface MZLogoProps {
  className?: string;
  label?: string;
}

/**
 * MZ monogram used as the site mark.
 * The SVG scales to its container, so the nav and the simple header can size it.
 */
export default function MZLogo({ className, label }: MZLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      width="100%"
      height="100%"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id="mz-logo-bg"
          x1="18"
          y1="8"
          x2="112"
          y2="122"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#14253F" />
          <stop offset="0.55" stopColor="#0A1424" />
          <stop offset="1" stopColor="#040A12" />
        </linearGradient>

        <linearGradient
          id="mz-logo-m"
          x1="22"
          y1="40"
          x2="62"
          y2="88"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C6D6E9" />
        </linearGradient>

        <linearGradient
          id="mz-logo-z"
          x1="70"
          y1="40"
          x2="106"
          y2="88"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--logo-z-1, #8BFFD0)" />
          <stop offset="0.48" stopColor="var(--logo-z-2, #34D399)" />
          <stop offset="1" stopColor="var(--logo-z-3, #059669)" />
        </linearGradient>

        <radialGradient
          id="mz-logo-glow"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(64 68) rotate(90) scale(50)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--logo-glow, #10B981)" stopOpacity="0.4" />
          <stop offset="1" stopColor="var(--logo-glow, #10B981)" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="mz-logo-sheen"
          x1="6"
          y1="6"
          x2="118"
          y2="82"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="0.58" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <pattern
          id="mz-logo-grid"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M12 0H0V12"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.09"
            strokeWidth="0.6"
          />
        </pattern>

        <clipPath id="mz-logo-tile">
          <rect x="4" y="4" width="120" height="120" rx="28" />
        </clipPath>

        <filter
          id="mz-logo-soft"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="4"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#mz-logo-bg)" />
      <rect
        x="4.75"
        y="4.75"
        width="118.5"
        height="118.5"
        rx="27.25"
        fill="none"
        stroke="var(--logo-stroke, #34D399)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <rect
        x="10"
        y="10"
        width="108"
        height="108"
        rx="22"
        fill="none"
        stroke="#94A3B8"
        strokeOpacity="0.14"
        strokeWidth="0.8"
      />
      <rect
        x="4"
        y="4"
        width="120"
        height="120"
        rx="28"
        fill="url(#mz-logo-grid)"
        clipPath="url(#mz-logo-tile)"
      />
      <circle cx="64" cy="68" r="50" fill="url(#mz-logo-glow)" />

      <path
        d="M22 88V40h12l8 34 8-34h12v48z"
        fill="url(#mz-logo-m)"
        filter="url(#mz-logo-soft)"
      />
      <path
        d="M70 40h36v12l-22 24h22v12H70V76l22-24H70z"
        fill="url(#mz-logo-z)"
        filter="url(#mz-logo-soft)"
      />

      <path
        d="M22 88V40h12l8 34 8-34h12v48"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
      <path
        d="M70 40h36v12l-22 24h22v12H70V76l22-24H70z"
        fill="none"
        stroke="#D1FAE5"
        strokeOpacity="0.32"
        strokeWidth="0.7"
      />

      <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#mz-logo-sheen)" />

      <path
        d="M101 22l1.6 4.4L107 28l-4.4 1.6L101 34l-1.6-4.4L95 28l4.4-1.6z"
        fill="var(--logo-z-1, #A7F3D0)"
        opacity="0.9"
      />
      <path
        d="M27 95l1.15 3.15L31.3 99.3l-3.15 1.15L27 103.6l-1.15-3.15L22.7 99.3l3.15-1.15z"
        fill="var(--logo-z-2, #34D399)"
        opacity="0.65"
      />
    </svg>
  );
}
