interface StepIndicatorProps {
  current: number
  total: number
}

export function StepIndicator({ current, total }: StepIndicatorProps) {
  return (
    <div className="step-indicator">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`step-dot ${i === current ? 'active' : ''} ${i < current ? 'completed' : ''}`}
        />
      ))}
    </div>
  )
}
