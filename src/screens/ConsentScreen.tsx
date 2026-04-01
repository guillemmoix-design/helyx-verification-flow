import { useState } from 'react'

interface ConsentScreenProps {
  onNext: () => void
}

export function ConsentScreen({ onNext }: ConsentScreenProps) {
  const [agreed, setAgreed] = useState(false)

  return (
    <>
      <div className="text-content" style={{ paddingTop: 'var(--spacing-xl)' }}>
        <h2>Before we begin</h2>
        <p>We need your consent to collect and process biometric data for identity verification.</p>
      </div>

      <div className="consent-list">
        <div className="consent-item">
          <div className="consent-bullet" />
          <span className="consent-item-text">
            A photo of your face will be captured and analyzed
          </span>
        </div>
        <div className="consent-item">
          <div className="consent-bullet" />
          <span className="consent-item-text">
            Your identity document will be photographed and verified
          </span>
        </div>
        <div className="consent-item">
          <div className="consent-bullet" />
          <span className="consent-item-text">
            Your biometric data will be processed to confirm your identity
          </span>
        </div>
        <div className="consent-item">
          <div className="consent-bullet" />
          <span className="consent-item-text">
            Data is stored securely and deleted after verification
          </span>
        </div>
      </div>

      <div className="banner">
        <svg className="banner-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <span className="banner-text">
          You can withdraw your consent at any time by contacting support.
        </span>
      </div>

      <div style={{ flex: 1 }} />

      <div
        className="checkbox-row"
        onClick={() => setAgreed(!agreed)}
        role="checkbox"
        aria-checked={agreed}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setAgreed(!agreed)}
      >
        <div className={`checkbox ${agreed ? 'checked' : ''}`}>
          {agreed && (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 7.5l3 3 6-7" />
            </svg>
          )}
        </div>
        <span className="checkbox-label">
          I consent to the collection and processing of my biometric data for identity verification purposes.
        </span>
      </div>

      <div className="footer">
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!agreed}
          style={{ opacity: agreed ? 1 : 0.4, cursor: agreed ? 'pointer' : 'not-allowed' }}
        >
          I agree and continue
        </button>
      </div>
    </>
  )
}
