interface DocumentCaptureScreenProps {
  onNext: () => void
}

export function DocumentCaptureScreen({ onNext }: DocumentCaptureScreenProps) {
  return (
    <div className="camera-view">
      {/* Simulated camera feed */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #1a3a3f 0%, #0c3035 50%, #0a2528 100%)',
        }}
      />
      <div className="camera-gradient" />

      {/* Document rectangle frame */}
      <div className="document-frame" />

      {/* Instructions */}
      <div className="camera-instructions">
        Place your document within the frame
      </div>

      {/* Shutter button */}
      <div className="shutter-area">
        <button
          className="shutter-btn"
          onClick={onNext}
          aria-label="Take photo"
        />
      </div>
    </div>
  )
}
