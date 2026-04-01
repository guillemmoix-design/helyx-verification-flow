interface StatusBarProps {
  onCamera?: boolean
}

export function StatusBar({ onCamera }: StatusBarProps) {
  return (
    <div className={`status-bar ${onCamera ? 'on-camera' : ''}`}>
      <span>9:41</span>
      <div className="status-bar-right">
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <rect x="0" y="4" width="3" height="8" rx="1" opacity="0.3" />
          <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" opacity="0.5" />
          <rect x="9" y="0.5" width="3" height="11.5" rx="1" opacity="0.7" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 3.6a6.3 6.3 0 0 1 4.24 1.64l1.06-1.06A8.1 8.1 0 0 0 8 1.5a8.1 8.1 0 0 0-5.3 2.68l1.06 1.06A6.3 6.3 0 0 1 8 3.6z" />
          <path d="M8 6.8c1.16 0 2.22.44 3.02 1.16l1.06-1.06A5.9 5.9 0 0 0 8 5a5.9 5.9 0 0 0-4.08 1.9l1.06 1.06A4.1 4.1 0 0 1 8 6.8z" />
          <circle cx="8" cy="10.5" r="1.5" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="currentColor">
          <rect x="0" y="1" width="22" height="11" rx="3.5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.35" />
          <rect x="1.5" y="2.5" width="18" height="8" rx="2" />
          <rect x="23.5" y="4.5" width="2.5" height="4" rx="1" opacity="0.4" />
        </svg>
      </div>
    </div>
  )
}
