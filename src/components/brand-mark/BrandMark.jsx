/**
 * Draws the gold Aria monogram inside the circular seal shown on the flyer.
 * @param {object} props Optional size class for the logo mark.
 * @returns {JSX.Element} Rendered logo artwork.
 */
export default function BrandMark({ className = 'h-12 w-12' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 120"
      className={className}
      fill="none"
    >
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="var(--color-surface)"
        stroke="var(--color-accent)"
        strokeWidth="2"
      />
      <path
        d="M29 65 49 30h13L43 65M36 52h20M50 30v40m0-22h13c12 0 12-17 0-17H50m12 17 14 22"
        stroke="var(--color-accent)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <text
        x="60"
        y="86"
        fill="var(--color-brand)"
        fontFamily="Georgia, serif"
        fontSize="7"
        fontWeight="600"
        letterSpacing="1"
        textAnchor="middle"
      >
        THE ARIA RESIDENCE
      </text>
      <text
        x="60"
        y="96"
        fill="var(--color-muted-light)"
        fontFamily="Arial, sans-serif"
        fontSize="3.5"
        letterSpacing="1.4"
        textAnchor="middle"
      >
        ABUJA
      </text>
    </svg>
  )
}
