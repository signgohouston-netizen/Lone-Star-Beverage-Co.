/**
 * Reusable inline-SVG bottle illustration.
 * Pass an `accent` hex color so each brand renders in its own color.
 * Used everywhere a product image would otherwise go (no photos yet).
 */

interface BottleProps {
  accent: string;
  /** Short label printed on the bottle "label" band. */
  label?: string;
  /** pH text shown on the band for alkaline lines. */
  ph?: string;
  /** Adds a gentle float animation (respects prefers-reduced-motion via CSS). */
  float?: boolean;
  className?: string;
  title?: string;
}

export default function Bottle({
  accent,
  label,
  ph,
  float = false,
  className,
  title,
}: BottleProps) {
  return (
    <svg
      className={`bottle${float ? " bottle--float" : ""}${
        className ? ` ${className}` : ""
      }`}
      viewBox="0 0 120 320"
      role="img"
      aria-label={title ?? `${label ?? "Beverage"} bottle illustration`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ ["--accent" as string]: accent }}
    >
      <defs>
        <linearGradient id={`body-${label}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.95" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.62" />
          <stop offset="1" stopColor={accent} stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`shine-${label}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* cap */}
      <rect x="44" y="6" width="32" height="20" rx="4" fill={accent} />
      <rect x="44" y="6" width="32" height="20" rx="4" fill="#000" opacity="0.12" />

      {/* neck */}
      <path
        d="M48 26 h24 v10 c0 4 4 6 4 12 v6 h-32 v-6 c0 -6 4 -8 4 -12 z"
        fill={accent}
        opacity="0.5"
      />

      {/* body */}
      <rect
        x="22"
        y="58"
        width="76"
        height="246"
        rx="26"
        fill={`url(#body-${label})`}
        stroke={accent}
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />

      {/* glass shine */}
      <rect
        x="30"
        y="70"
        width="20"
        height="222"
        rx="10"
        fill={`url(#shine-${label})`}
      />

      {/* label band */}
      <rect
        x="22"
        y="150"
        width="76"
        height="92"
        fill="#0a1628"
        opacity="0.86"
      />
      <rect
        x="22"
        y="150"
        width="76"
        height="92"
        fill="none"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1"
      />

      {ph ? (
        <text
          x="60"
          y="186"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="20"
          fontWeight="700"
          fill={accent}
        >
          {ph}
        </text>
      ) : null}

      {label ? (
        <text
          x="60"
          y={ph ? 214 : 200}
          textAnchor="middle"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.5"
          fill="#e6eef2"
        >
          {label.toUpperCase()}
        </text>
      ) : null}

      {/* base shadow line */}
      <rect x="22" y="296" width="76" height="8" rx="4" fill="#000" opacity="0.18" />
    </svg>
  );
}
