interface ConstellationPatternProps {
  className?: string
}

export function ConstellationPattern({
  className = '',
}: ConstellationPatternProps) {
  return (
    <svg
      viewBox="0 0 400 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
        <line x1="210" y1="15" x2="295" y2="55" />
        <line x1="295" y1="55" x2="365" y2="20" />
        <line x1="295" y1="55" x2="345" y2="120" />
        <line x1="295" y1="55" x2="235" y2="115" />
        <line x1="235" y1="115" x2="345" y2="120" />
        <line x1="235" y1="115" x2="170" y2="85" />
        <line x1="170" y1="85" x2="210" y2="15" />
        <line x1="345" y1="120" x2="405" y2="95" />
        <line x1="365" y1="20" x2="405" y2="95" />
        <line x1="235" y1="115" x2="270" y2="175" />
        <line x1="345" y1="120" x2="270" y2="175" />
        <line x1="170" y1="85" x2="120" y2="155" />
        <line x1="235" y1="115" x2="120" y2="155" />
      </g>
      <g fill="currentColor" fillOpacity="0.35">
        <circle cx="210" cy="15" r="2.2" />
        <circle cx="295" cy="55" r="2.6" />
        <circle cx="365" cy="20" r="2" />
        <circle cx="345" cy="120" r="2.4" />
        <circle cx="235" cy="115" r="2.6" />
        <circle cx="170" cy="85" r="2" />
        <circle cx="270" cy="175" r="2.2" />
        <circle cx="120" cy="155" r="2" />
      </g>
    </svg>
  )
}
