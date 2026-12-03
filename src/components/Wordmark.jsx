import React from 'react';

/**
 * Editable Brand Wordmark for DAN Agro Food Industries.
 * Replace the inner markup with an <img> of the client's final logo when ready.
 */
export function WheatMark({ className = 'w-7 h-7', strokeColor = '#E3A82B' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Central stem */}
      <path
        d="M18 32V6"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Top tip grain */}
      <path
        d="M18 3.5C19.8 5.2 19.8 7.8 18 9.5C16.2 7.8 16.2 5.2 18 3.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Upper pair */}
      <path
        d="M18 12.5C14.2 11.8 11.8 9.2 11.8 6.5C15.2 6.8 17.6 9.1 18 12.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 12.5C21.8 11.8 24.2 9.2 24.2 6.5C20.8 6.8 18.4 9.1 18 12.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Middle pair */}
      <path
        d="M18 18.5C13.6 17.7 11 14.8 11 11.8C14.8 12.2 17.5 14.7 18 18.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 18.5C22.4 17.7 25 14.8 25 11.8C21.2 12.2 18.5 14.7 18 18.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Lower pair */}
      <path
        d="M18 24.5C14 23.8 11.8 21.2 11.8 18.5C15.2 18.9 17.6 21.1 18 24.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 24.5C22 23.8 24.2 21.2 24.2 18.5C20.8 18.9 18.4 21.1 18 24.5Z"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Wordmark({
  theme = 'dark',
  size = 'md',
  className = '',
}) {
  const isLight = theme === 'light';
  const mainColor = isLight ? 'text-cream' : 'text-pine';
  const subColor = isLight ? 'text-wheat-soft/90' : 'text-leaf';
  const markColor = isLight ? '#E3A82B' : '#3F7D3A';

  const sizing = {
    sm: {
      icon: 'w-7 h-7',
      title: 'text-base sm:text-lg tracking-[0.06em]',
      sub: 'text-[9px] tracking-[0.22em]',
    },
    md: {
      icon: 'w-8 h-8 sm:w-9 sm:h-9',
      title: 'text-lg sm:text-xl tracking-[0.06em]',
      sub: 'text-[9.5px] sm:text-[10px] tracking-[0.24em]',
    },
    lg: {
      icon: 'w-11 h-11',
      title: 'text-2xl sm:text-3xl tracking-[0.08em]',
      sub: 'text-[11px] tracking-[0.28em]',
    },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`flex items-center justify-center rounded-full p-1 border ${
          isLight ? 'border-wheat/35 bg-pine-light/40' : 'border-pine/15 bg-oat/70'
        }`}
      >
        <WheatMark className={sizing.icon} strokeColor={markColor} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-serif font-semibold ${sizing.title} ${mainColor}`}>
          DAN AGRO
        </span>
        <span
          className={`font-sans font-semibold uppercase mt-1 ${sizing.sub} ${subColor}`}
        >
          FOOD INDUSTRIES
        </span>
      </div>
    </div>
  );
}
