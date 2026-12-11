import { useState } from 'react';
import { BRAND } from '../data/siteData';

interface BrandLogoProps {
  variant?: 'light-bg' | 'dark-bg';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  iconOnlyOnFallback?: boolean;
}

let cachedLogoUnavailable = false;

export function BrandLogo({
  variant = 'light-bg',
  showTagline = false,
  size = 'md',
  iconOnlyOnFallback = false,
}: BrandLogoProps) {
  const [logoImageFailed, setLogoImageFailed] = useState(cachedLogoUnavailable);

  const imgHeightClass =
    size === 'sm' ? 'h-8' : size === 'lg' ? 'h-11 sm:h-13' : 'h-9 sm:h-10';

  const titleColor = variant === 'dark-bg' ? 'text-white' : 'text-[#0B1E3D]';
  const taglineColor = variant === 'dark-bg' ? 'text-sky-300' : 'text-blue-700';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {!logoImageFailed ? (
        <img
          src={BRAND.logoPath}
          alt={`${BRAND.name} Official Logo`}
          width={48}
          height={48}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            cachedLogoUnavailable = true;
            setLogoImageFailed(true);
          }}
          className={`${imgHeightClass} w-auto max-w-[220px] object-contain shrink-0`}
        />
      ) : (
        <span className="inline-flex items-center gap-2.5 shrink-0">
          {/* Clean SVG emblem preserving brand geometry until official /logo.png file is placed in public/ */}
          <svg
            viewBox="0 0 40 40"
            className={`${
              size === 'lg' ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-8 h-8'
            } shrink-0`}
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="36"
              height="36"
              rx="8"
              fill={variant === 'dark-bg' ? '#1D4ED8' : '#0B1E3D'}
            />
            <path
              d="M9 15C13 15 15 11 20 11C25 11 27 15 31 15"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M9 21C13 21 15 17 20 17C25 17 27 21 31 21"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M9 27C13 27 15 23 20 23C25 23 27 27 31 27"
              stroke="#93C5FD"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          {!iconOnlyOnFallback && (
            <span className="flex flex-col leading-none">
              <span
                className={`font-display font-bold tracking-tight whitespace-nowrap ${
                  size === 'lg'
                    ? 'text-base sm:text-xl'
                    : size === 'sm'
                      ? 'text-xs sm:text-sm'
                      : 'text-xs sm:text-sm lg:text-base'
                } ${titleColor}`}
              >
                {BRAND.name}
              </span>
              {showTagline && (
                <span className={`text-[11px] font-medium mt-1 whitespace-nowrap ${taglineColor}`}>
                  {BRAND.tagline}
                </span>
              )}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
