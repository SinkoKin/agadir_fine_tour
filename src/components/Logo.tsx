import { useId } from 'react'

interface LogoProps {
  tone?: 'light' | 'dark'
  className?: string
  withTagline?: boolean
}

export function Logo({ tone = 'dark', className = '', withTagline = false }: LogoProps) {
  const clipId = `logo-seal-${useId().replace(/:/g, '')}`
  const wordmarkColor = tone === 'light' ? '#F5F0E6' : '#123C46'
  const ringColor = tone === 'light' ? '#D7B98C' : '#123C46'

  return (
    <span className={`logo logo--${tone} ${className}`.trim()}>
      <svg
        className="logo__mark"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="24" cy="24" r="23" />
          </clipPath>
        </defs>
        <circle cx="24" cy="24" r="23" fill="#123C46" stroke={ringColor} strokeWidth="1" />
        <g clipPath={`url(#${clipId})`}>
          <circle cx="31" cy="16.3" r="5.6" fill="#D7B98C" />
          <path d="M1 29.4h46" stroke="#F5F0E6" strokeOpacity=".58" strokeWidth=".9" />
          <path
            d="M1 29.4c6.3 0 10.1-8.3 17-8.3s10.4 8.3 17.9 8.3H46Z"
            fill="#D7B98C"
          />
          <path
            d="M5.6 36.8c4-2.7 8-2.7 12 0s8 2.7 12 0 8-2.7 12 0"
            fill="none"
            stroke="#F5F0E6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <span className="logo__lockup">
        <span className="logo__name" style={{ color: wordmarkColor }}>
          AGADIR
        </span>
        <span className="logo__sub" style={{ color: wordmarkColor }}>
          FINE TOUR
        </span>
        {withTagline && (
          <span className="logo__tagline" style={{ color: wordmarkColor }}>
            Beyond the ordinary
          </span>
        )}
      </span>
    </span>
  )
}
