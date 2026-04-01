export function CompletionScreen() {
  return (
    <>
      <div style={{ flex: 1 }} />

      <div className="illustration-area">
        <div className="completion-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <div className="text-content">
        <h2>Thank you!</h2>
        <p>Your verification is being processed. We'll notify you once it's complete. This usually takes just a few minutes.</p>
      </div>

      <div style={{ flex: 1 }} />

      <div className="footer">
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Done
        </button>
      </div>
    </>
  )
}
