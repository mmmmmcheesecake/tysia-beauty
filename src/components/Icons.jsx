/** Ikona Instagrama (Lucide nie zawiera już logotypów marek). */
export function InstagramIcon({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Lilia — „motyw przewodni” Martyny, użyta jako delikatny ornament. */
export function LilyMark({ size = 22, ...props }) {
  const petals = [0, 60, 120, 180, 240, 300]
  const stamens = [30, 150, 270]
  return (
    <svg
      width={size}
      height={size}
      viewBox="-32 -32 64 64"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {petals.map((angle) => (
        <path
          key={angle}
          d="M0 -3 C 6.5 -11 7 -21 0 -29.5 C -7 -21 -6.5 -11 0 -3 Z"
          transform={`rotate(${angle})`}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {stamens.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0 L0 -14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <ellipse cx="0" cy="-16.5" rx="1.6" ry="2.6" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  )
}
