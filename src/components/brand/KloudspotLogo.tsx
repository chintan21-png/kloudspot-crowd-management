interface KloudspotLogoProps {
  className?: string
  iconSize?: number
  textClassName?: string
}

export function KloudspotLogo({
  className = '',
  iconSize = 26,
  textClassName = 'text-xl font-semibold tracking-tight text-white',
}: KloudspotLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 3C9.373 3 4 8.029 4 14.231c0 3.058 1.305 5.83 3.418 7.855l-.886 5.19a.75.75 0 0 0 1.08.795l4.66-2.365A12.56 12.56 0 0 0 16 25.462c6.627 0 12-5.029 12-11.231C28 8.029 22.627 3 16 3Z"
          fill="currentColor"
          className="text-white"
        />
        <path
          d="M11.75 16.75a5.25 5.25 0 0 1 5.25-5.25"
          stroke="#0e3436"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M14.25 16.75a2.75 2.75 0 0 1 2.75-2.75"
          stroke="#0e3436"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="17" cy="16.75" r="1.25" fill="#0e3436" />
      </svg>
      <span className={textClassName}>kloudspot</span>
    </div>
  )
}
