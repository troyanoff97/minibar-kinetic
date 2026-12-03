import { useId } from 'react';
import { packages } from '../data';

const capacity = Math.max(...packages.map((p) => p.beerLitres));
export function VolumeGlass({ litres }: { litres: number }) {
  const clipId = useId();
  const offset = (1 - litres / capacity) * 32;
  return (
    <svg
      className="volume-glass"
      width="32"
      height="42"
      viewBox="0 0 36 48"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M5 5h26l-4 36H9z" />
        </clipPath>
      </defs>
      <g clipPath={'url(#' + clipId + ')'}>
        <g className="pint-liquid" style={{ transform: 'translateY(' + offset + 'px)' }}>
          <path fill="#cb732e" d="M2 9q7-4 16 0t17 0v37H2z" />
          <path fill="none" stroke="#f8d895" strokeWidth="3.5" d="M2 9q7-4 16 0t17 0" />
          <path fill="none" stroke="currentColor" strokeWidth="1" d="M2 7q7-4 16 0t17 0" />
          <g fill="#f8d895">
            <circle cx="13" cy="25" r="1.3" />
            <circle cx="22" cy="18" r="1" />
            <circle cx="18" cy="31" r="1" />
          </g>
        </g>
      </g>
      <path
        d="M4 4h28l-4 38H8zM9 45h18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="m9 11 1.8 17" fill="none" stroke="#fbf6eb" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
