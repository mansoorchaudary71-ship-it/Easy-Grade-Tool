import React from 'react';
import { BRAND } from '../brand/brand';

/**
 * Easy Grade Tool brand logo — "E Bars" (chosen 2026-12-15).
 *
 * A geometric E of three rounded bars: near-black (#0d0c22) top and bottom,
 * Dribbble amber (#2563eb) middle bar, beside a lowercase Mona Sans wordmark
 * with a amber full stop. Colours match the site's Dribbble UI.
 *
 * Exports:
 *   <Logo />          mark + wordmark (navbar, footer); `iconOnly` for the mark alone
 *   <BrandMark />     the app-icon tile (also used to generate favicons / PWA icons)
 *   <LogoLockup />    the horizontal lockup as a single SVG (also used for public/logo.svg)
 *
 * Geometry and colours live in src/brand/brand.ts. After changing either, run
 * `npx tsx scripts/generateIcons.ts` to refresh the files in /public.
 */

export type MarkVariant = 'standard' | 'maskable';

/** The three E bars on a 64 x 64 grid (the original logo-sheet geometry). */
const Bars: React.FC<{ ink: string }> = ({ ink }) => (
  <>
    <rect x="13" y="11" width="10" height="42" rx="5" fill={ink} />
    <rect x="13" y="11" width="38" height="10" rx="5" fill={ink} />
    <rect x="13" y="27" width="29" height="10" rx="5" fill={BRAND.accent} />
    <rect x="13" y="43" width="38" height="10" rx="5" fill={ink} />
  </>
);

/**
 * The app-icon artwork on a 512 x 512 canvas: the E bars on a white tile with a
 * hairline border. The maskable variant is full-bleed white with the bars inside
 * the 80% safe zone (the OS applies its own mask).
 */
const MarkArtwork: React.FC<{ variant: MarkVariant }> = ({ variant }) => {
  const maskable = variant === 'maskable';
  return (
    <>
      <rect width="512" height="512" rx={maskable ? 0 : 124} fill={BRAND.tile} />
      {!maskable && (
        <rect
          x="2"
          y="2"
          width="508"
          height="508"
          rx="122"
          fill="none"
          stroke={BRAND.tileBorder}
          strokeWidth="4"
        />
      )}
      <g transform={maskable ? 'translate(256 256) scale(6.4) translate(-32 -32)' : 'scale(8)'}>
        <Bars ink={BRAND.ink} />
      </g>
    </>
  );
};

interface BrandMarkProps {
  /** CSS size of the icon (number = px). Ignored when the element is sized with className. */
  size?: number | string;
  variant?: MarkVariant;
  /** Kept for scripts/generateIcons.ts compatibility; no ids are needed any more. */
  idPrefix?: string;
  className?: string;
  /** Accessible name. Leave empty when the icon is decorative. */
  title?: string;
}

/** The standalone app icon (white tile + E bars). */
export const BrandMark: React.FC<BrandMarkProps> = ({ size, variant = 'standard', className, title }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    width={size}
    height={size}
    fill="none"
    className={className}
    {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
  >
    <MarkArtwork variant={variant} />
  </svg>
);

/** The bare E bars (no tile) used beside the wordmark in the header/footer. */
const BareMark: React.FC<{ className?: string; onDark?: boolean }> = ({ className, onDark = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <Bars ink={onDark ? '#ffffff' : BRAND.ink} />
  </svg>
);

interface LogoLockupProps {
  className?: string;
  idPrefix?: string;
  /** Explicit fills for static files (public/logo.svg). Omit for the light-background colours. */
  textFill?: string;
  accentFill?: string;
  /** Hover animation on the mark. Turned off when generating static files. */
  interactive?: boolean;
}

/** Mark + wordmark as one SVG. Height is controlled with CSS; the width follows the aspect ratio. */
export const LogoLockup: React.FC<LogoLockupProps> = ({
  className,
  textFill,
  accentFill,
  interactive = true,
}) => {
  const dark = textFill === BRAND.textDark;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 2480 512"
      fill="none"
      role="img"
      aria-label="Easy Grade Tool"
      className={interactive ? `${className ?? ''} overflow-visible`.trim() : className}
    >
      <g
        className={
          interactive
            ? 'origin-center [transform-box:fill-box] transition-transform duration-200 ease-out group-hover:scale-105 [.brand:hover_&]:scale-105 motion-reduce:transition-none'
            : undefined
        }
      >
        <g transform="scale(8)">
          <Bars ink={dark ? '#ffffff' : BRAND.ink} />
        </g>
      </g>
      <text
        x="580"
        y="338"
        fontFamily="'Mona Sans', Arial, sans-serif"
        fontSize="252"
        fontWeight="800"
        letterSpacing="-9"
        fill={textFill ?? BRAND.textLight}
      >
        easy grade tool
        <tspan fill={accentFill ?? BRAND.accent}>.</tspan>
      </text>
    </svg>
  );
};

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Use on dark surfaces: white bars + white wordmark, amber accents kept. */
  onDark?: boolean;
}

const TEXT_SIZE = {
  sm: 'text-[17px]',
  md: 'text-[19px] sm:text-[22px]',
  lg: 'text-[32px]',
} as const;

const MARK_SIZE = {
  sm: 'size-6',
  md: 'size-7 sm:size-8',
  lg: 'size-11',
} as const;

/**
 * Official Easy Grade Tool logo: E-bars mark + lowercase wordmark with amber full stop.
 * `iconOnly` returns the square app-icon tile.
 */
export const Logo: React.FC<LogoProps> = ({ className = '', iconOnly = false, size = 'md', onDark = false }) => {
  if (iconOnly) {
    return (
      <BrandMark
        className={`${MARK_SIZE[size]} shrink-0 transition-transform duration-200 ease-out group-hover:scale-105 [.brand:hover_&]:scale-105 motion-reduce:transition-none ${className}`}
      />
    );
  }
  return (
    <span
      className={`inline-flex select-none items-center gap-2.5 ${TEXT_SIZE[size]} font-extrabold leading-none tracking-[-0.035em] ${
        onDark ? 'text-white' : 'text-[#0d0c22]'
      } ${className}`}
      role="img"
      aria-label="Easy Grade Tool"
    >
      <BareMark
        onDark={onDark}
        className={`${MARK_SIZE[size]} shrink-0 transition-transform duration-200 ease-out group-hover:scale-105 [.brand:hover_&]:scale-105 motion-reduce:transition-none`}
      />
      <span aria-hidden="true" className="whitespace-nowrap">
        easy grade tool<span className="text-[#f59e0b]">.</span>
      </span>
    </span>
  );
};

export default Logo;
