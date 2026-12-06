import React from 'react';
import { CourseIconKey } from '../types';

interface ServiceIconProps {
  icon: CourseIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ icon, className = 'w-14 h-14' }) => {
  const stroke = 'currentColor';

  switch (icon) {
    case 'keyboard':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="16" width="52" height="28" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <line x1="6" y1="24" x2="58" y2="24" stroke={stroke} strokeWidth="1.2" />
          <line x1="14.6" y1="24" x2="14.6" y2="44" stroke={stroke} strokeWidth="1.2" />
          <line x1="23.3" y1="24" x2="23.3" y2="44" stroke={stroke} strokeWidth="1.2" />
          <line x1="32" y1="24" x2="32" y2="44" stroke={stroke} strokeWidth="1.2" />
          <line x1="40.6" y1="24" x2="40.6" y2="44" stroke={stroke} strokeWidth="1.2" />
          <line x1="49.3" y1="24" x2="49.3" y2="44" stroke={stroke} strokeWidth="1.2" />
          <rect x="12.2" y="24" width="4.8" height="11.5" fill={stroke} />
          <rect x="20.9" y="24" width="4.8" height="11.5" fill={stroke} />
          <rect x="38.2" y="24" width="4.8" height="11.5" fill={stroke} />
          <rect x="46.9" y="24" width="4.8" height="11.5" fill={stroke} />
          <line x1="16" y1="44" x2="12" y2="54" stroke={stroke} strokeWidth="1.5" />
          <line x1="48" y1="44" x2="52" y2="54" stroke={stroke} strokeWidth="1.5" />
          <circle cx="14" cy="20" r="1.2" fill={stroke} />
          <circle cx="19" cy="20" r="1.2" fill={stroke} />
          <line x1="42" y1="20" x2="52" y2="20" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'guitar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M44 10L54 20L49 25L39 15L44 10Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="41" y1="18" x2="27" y2="32" stroke={stroke} strokeWidth="1.5" />
          <line x1="45" y1="22" x2="31" y2="36" stroke={stroke} strokeWidth="1.5" />
          <path
            d="M28 29C23 26 17 28 15 33C13.5 36.5 14.5 39 13 41C10 44.5 9.5 50 13.5 53.5C17.5 57 23.5 56 26.5 52C28 50 29.5 49.5 32.5 48.5C37 47 39.5 41.5 36 36"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="41" r="4" stroke={stroke} strokeWidth="1.4" />
          <line x1="17" y1="46" x2="21" y2="50" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'vocal':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="23" y="10" width="18" height="26" rx="9" stroke={stroke} strokeWidth="1.5" />
          <line x1="23" y1="19" x2="41" y2="19" stroke={stroke} strokeWidth="1.2" />
          <line x1="23" y1="25" x2="41" y2="25" stroke={stroke} strokeWidth="1.2" />
          <path
            d="M17 25V27C17 35.284 23.716 42 32 42C40.284 42 47 35.284 47 27V25"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line x1="32" y1="42" x2="32" y2="53" stroke={stroke} strokeWidth="1.5" />
          <line x1="22" y1="53" x2="42" y2="53" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'mixer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="12" width="48" height="40" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <line x1="8" y1="23" x2="56" y2="23" stroke={stroke} strokeWidth="1.2" />
          <circle cx="17" cy="17.5" r="2.2" stroke={stroke} strokeWidth="1.2" />
          <circle cx="27" cy="17.5" r="2.2" stroke={stroke} strokeWidth="1.2" />
          <circle cx="37" cy="17.5" r="2.2" stroke={stroke} strokeWidth="1.2" />
          <circle cx="47" cy="17.5" r="2.2" stroke={stroke} strokeWidth="1.2" />
          <line x1="17" y1="28" x2="17" y2="47" stroke={stroke} strokeWidth="1.2" />
          <rect x="14" y="34" width="6" height="4" fill={stroke} />
          <line x1="27" y1="28" x2="27" y2="47" stroke={stroke} strokeWidth="1.2" />
          <rect x="24" y="39" width="6" height="4" fill={stroke} />
          <line x1="37" y1="28" x2="37" y2="47" stroke={stroke} strokeWidth="1.2" />
          <rect x="34" y="31" width="6" height="4" fill={stroke} />
          <line x1="47" y1="28" x2="47" y2="47" stroke={stroke} strokeWidth="1.2" />
          <rect x="44" y="37" width="6" height="4" fill={stroke} />
        </svg>
      );

    case 'rental':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="12" width="22" height="40" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="21" cy="23" r="4" stroke={stroke} strokeWidth="1.4" />
          <circle cx="21" cy="39" r="6.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="21" cy="39" r="2" fill={stroke} />
          <rect x="36" y="18" width="18" height="34" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <line x1="40" y1="24" x2="50" y2="24" stroke={stroke} strokeWidth="1.3" />
          <circle cx="45" cy="38" r="5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="45" cy="38" r="1.5" fill={stroke} />
        </svg>
      );

    case 'saxophone':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 14H25C28 14 30 16 30 19V42C30 47.5 34.5 52 40 52C45.5 52 49 48 49 42.5V35"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse cx="49" cy="33" rx="6" ry="3.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="30" cy="24" r="1.6" fill={stroke} />
          <circle cx="30" cy="30" r="1.6" fill={stroke} />
          <circle cx="30" cy="36" r="1.6" fill={stroke} />
        </svg>
      );

    case 'english':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 16H29C31 16 32 17.5 32 19.5V48C32 46.5 30.5 45 28.5 45H12V16Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M52 16H35C33 16 32 17.5 32 19.5V48C32 46.5 33.5 45 35.5 45H52V16Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="17" y1="24" x2="26" y2="24" stroke={stroke} strokeWidth="1.2" />
          <line x1="17" y1="30" x2="26" y2="30" stroke={stroke} strokeWidth="1.2" />
          <line x1="17" y1="36" x2="24" y2="36" stroke={stroke} strokeWidth="1.2" />
          <line x1="38" y1="24" x2="47" y2="24" stroke={stroke} strokeWidth="1.2" />
          <line x1="38" y1="30" x2="47" y2="30" stroke={stroke} strokeWidth="1.2" />
          <line x1="38" y1="36" x2="45" y2="36" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
};
