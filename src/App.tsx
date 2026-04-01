import { useState } from 'react'
import './App.css'
import { StatusBar } from './components/StatusBar'
import { Header } from './components/Header'
import { StepIndicator } from './components/StepIndicator'
import { PoweredBy } from './components/PoweredBy'
import { IntroScreen } from './screens/IntroScreen'
import { ConsentScreen } from './screens/ConsentScreen'
import { FaceCaptureScreen } from './screens/FaceCaptureScreen'
import { DocumentCaptureScreen } from './screens/DocumentCaptureScreen'
import { CompletionScreen } from './screens/CompletionScreen'

const STEPS = ['intro', 'consent', 'face', 'document', 'completion'] as const
type Step = (typeof STEPS)[number]

function App() {
  const [step, setStep] = useState<Step>('intro')
  const stepIndex = STEPS.indexOf(step)

  const next = () => {
    const nextIndex = stepIndex + 1
    if (nextIndex < STEPS.length) {
      setStep(STEPS[nextIndex])
    }
  }

  const back = () => {
    const prevIndex = stepIndex - 1
    if (prevIndex >= 0) {
      setStep(STEPS[prevIndex])
    }
  }

  const isCamera = step === 'face' || step === 'document'

  return (
    <div className="phone-frame">
      {!isCamera && <StatusBar />}
      {isCamera && <StatusBar onCamera />}

      {step !== 'intro' && step !== 'completion' && (
        <Header onBack={back} onCamera={isCamera} />
      )}

      {!isCamera && step !== 'completion' && (
        <StepIndicator current={stepIndex} total={STEPS.length} />
      )}

      <div className="screen-content" key={step}>
        <div className="screen-enter">
          {step === 'intro' && <IntroScreen onNext={next} />}
          {step === 'consent' && <ConsentScreen onNext={next} />}
          {step === 'face' && <FaceCaptureScreen onNext={next} />}
          {step === 'document' && <DocumentCaptureScreen onNext={next} />}
          {step === 'completion' && <CompletionScreen />}
        </div>
      </div>

      {!isCamera && <PoweredBy />}
    </div>
  )
}

export default App
