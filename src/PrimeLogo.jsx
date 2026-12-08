import React from 'react';

export default function PrimeLogo() {
  return (
    <a className="logo" href="#home" aria-label="Prime Car Wash & Accessories home">
      <svg className="logo-mark" viewBox="0 0 214 66" aria-hidden="true" focusable="false">
        <g fill="currentColor">
          {/* Roofline and the sweep across the hood and rear deck. */}
          <path d="M61 24C86 9 108 3 132 6c19 2 35 8 49 16l-9 1C157 16 143 11 130 10c-24-2-45 4-69 14Z" />
          <path d="M16 32c19-10 39-12 66-10l33 3c17 1 34-1 51-3 14-2 24-1 34 3l-4 3c-10-4-20-4-31-3-17 2-34 5-51 3l-34-3c-24-2-43 0-64 7Z" />
          <path d="m203 11 1.6 5.4L210 18l-5.4 1.6L203 25l-1.6-5.4L196 18l5.4-1.6Z" />
          <path d="m211 23 .8 2.7 2.7.8-2.7.8-.8 2.7-.8-2.7-2.7-.8 2.7-.8Z" />
          <circle cx="6" cy="19" r="2.5" />
          <circle cx="4" cy="31" r="3.2" />
          <circle cx="8" cy="44" r="4.4" />
          {/* Custom letter outlines keep the wordmark independent of fonts. */}
          <g transform="translate(29 33) skewX(-22)" fillRule="evenodd">
            <path d="M0 0h24c7 0 10 3 10 9s-4 10-11 10H10v10H0Zm10 6v7h11c2 0 3-1 3-4 0-2-1-3-3-3Z" />
            <path transform="translate(37)" d="M0 0h24c7 0 10 3 10 9 0 4-2 7-7 8l9 12H24l-8-10h-6v10H0Zm10 6v7h11c2 0 3-1 3-4 0-2-1-3-3-3Z" />
            <path transform="translate(77)" d="M0 0h10v29H0Z" />
            <path transform="translate(92)" d="M0 0h14l8 16 8-16h14v29H34V10l-9 19h-6L10 10v19H0Z" />
            <path transform="translate(141)" d="M0 0h32v7H10v4h19v6H10v5h22v7H0Z" />
          </g>
        </g>
      </svg>
      <small>CAR WASH &amp; ACCESSORIES</small>
    </a>
  )
}
