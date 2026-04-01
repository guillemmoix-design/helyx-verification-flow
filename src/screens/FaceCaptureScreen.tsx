interface FaceCaptureScreenProps {
  onNext: () => void
}

export function FaceCaptureScreen({ onNext }: FaceCaptureScreenProps) {
  return (
    <div className="camera-view">
      {/* Simulated camera feed */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #1a3a3f 0%, #0c3035 40%, #0a2528 100%)',
        }}
      />
      <div className="camera-gradient" />

      {/* Face oval frame */}
      <div className="face-frame" />

      {/* Instructions */}
      <div className="camera-instructions">
        Position your face in the oval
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
