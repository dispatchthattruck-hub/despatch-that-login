import { useState } from 'react'
import './App.css'

function Logo({ size = 'normal' }: { size?: 'normal' | 'small' }) {
  return (
    <div className={`logo ${size}`}>
      <svg className="sphere" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="ball" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#b8fff6" />
            <stop offset="45%" stopColor="#00e5d0" />
            <stop offset="100%" stopColor="#00a89e" />
          </radialGradient>
          <linearGradient id="chev" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d0fff8" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#ball)" />
        <ellipse cx="42" cy="38" rx="18" ry="12" fill="#ffffff" opacity="0.55" />
        <path d="M48 78 L72 60 L48 42" fill="none" stroke="url(#chev)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="78" cy="78" r="3" fill="#ffffff" opacity="0.7" />
      </svg>
      <span className="wordmark">Despatch That</span>
    </div>
  )
}

function FitToDrivePage() {
  const [checks, setChecks] = useState({
    fit: false,
    rest: false,
    fatigue: false,
    alcohol: false,
    drugs: false,
    medical: false,
    licence: false,
  })
  const [declared, setDeclared] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const allChecked = Object.values(checks).every(Boolean)
  const canProceed = allChecked && declared

  const toggle = (key: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleDeclare = () => {
    if (!canProceed) return
    setSubmitted(true)
  }

  const items = [
    { key: 'fit' as const, label: 'I am fit to drive and perform my duties safely' },
    { key: 'rest' as const, label: 'I have had adequate rest and sleep since my last shift' },
    { key: 'fatigue' as const, label: 'I am not fatigued and do not feel impaired by tiredness' },
    { key: 'alcohol' as const, label: 'I am not under the influence of alcohol' },
    { key: 'drugs' as const, label: 'I am not under the influence of drugs or medication that affects my ability to drive' },
    { key: 'medical' as const, label: 'I have no medical condition that would affect my ability to drive safely' },
    { key: 'licence' as const, label: 'My licence is current and I am authorised to drive this vehicle' },
  ]

  return (
    <div className="login-card fit-page">
      <Logo size="small" />
      <h2 className="page-title">Fit to Drive</h2>

      {!submitted ? (
        <>
          <div className="checks">
            {items.map(item => (
              <label key={item.key} className="check-row">
                <input type="checkbox" checked={checks[item.key]} onChange={() => toggle(item.key)} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <div className="declaration">
            <label className="check-row">
              <input type="checkbox" checked={declared} onChange={() => setDeclared(!declared)} disabled={!allChecked} />
              <span>I declare that the above is true and correct</span>
            </label>
          </div>

          {!canProceed && (
            <p className="hard-rule">All items must be ticked to proceed</p>
          )}

          <button type="button" disabled={!canProceed} onClick={handleDeclare}>
            Submit declaration
          </button>
        </>
      ) : (
        <div className="success">
          <div className="success-icon">✓</div>
          <p>Fit to drive declaration submitted</p>
          <p className="muted">Recorded for HVNL compliance</p>
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <div className="login-wrapper">
      <FitToDrivePage />
    </div>
  )
}

export default App
