interface HeaderProps {
  onBack?: () => void
  onCamera?: boolean
}

export function Header({ onBack, onCamera }: HeaderProps) {
  const iconColor = onCamera ? '#ffffff' : '#0c3035'

  return (
    <div className={`header ${onCamera ? 'on-camera' : ''}`}>
      <div
        className={`header-icon ${onCamera ? 'on-camera' : ''}`}
        onClick={onBack}
        role="button"
        tabIndex={0}
        aria-label="Go back"
        onKeyDown={(e) => e.key === 'Enter' && onBack?.()}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </div>

      {!onCamera && (
        <svg className="header-logo" viewBox="0 0 80 24" fill="none">
          <text x="0" y="18" fontFamily="Inter" fontWeight="700" fontSize="16" fill="#0c3035">
            veriff
          </text>
        </svg>
      )}

      <div
        className={`header-icon ${onCamera ? 'on-camera' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </div>
    </div>
  )
}
