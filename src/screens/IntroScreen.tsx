interface IntroScreenProps {
  onNext: () => void
}

export function IntroScreen({ onNext }: IntroScreenProps) {
  return (
    <>
      <div className="illustration-area">
        <div className="illustration-circle">
          <svg viewBox="0 0 100 100" fill="none">
            {/* Selfie illustration */}
            <circle cx="50" cy="35" r="18" stroke="#0c3035" strokeWidth="3" fill="none" />
            <path d="M25 80c0-14 11-25 25-25s25 11 25 25" stroke="#0c3035" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="60" y="55" width="22" height="30" rx="4" stroke="#0c3035" strokeWidth="2.5" fill="#0c3035" opacity="0.15" />
            <circle cx="71" cy="65" r="4" stroke="#0c3035" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>

      <div className="text-content">
        <h2>Let's verify your identity</h2>
        <p>We'll need to take a photo of your face and your identity document. This usually takes less than a minute.</p>
      </div>

      <div style={{ flex: 1 }} />

      <div className="footer">
        <div className="privacy-notice">
          By continuing, you agree to Veriff processing your personal data in accordance with their{' '}
          <a href="#">Privacy Policy</a>.
        </div>
        <button className="btn btn-primary" onClick={onNext}>
          Start verification
        </button>
        <button className="btn-text">Not now</button>
      </div>
    </>
  )
}
