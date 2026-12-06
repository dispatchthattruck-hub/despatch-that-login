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

function FitToDrivePage({ onComplete }: { onComplete: () => void }) {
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

  const allChecked = Object.values(checks).every(Boolean)
  const canProceed = allChecked && declared

  const toggle = (key: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }))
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

      <button type="button" disabled={!canProceed} onClick={onComplete}>
        Continue
      </button>
    </div>
  )
}

function JobDaySheetPage() {
  const [form, setForm] = useState({
    sendCustomer: '',
    sendAddress: '',
    recvCustomer: '',
    recvAddress: '',
    product: '',
    reference: '',
    weight: '',
  })

  const update = (key: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const canSubmit = Object.values(form).every(v => v.trim() !== '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    alert('Day sheet saved (demo)')
  }

  return (
    <div className="login-card fit-page">
      <Logo size="small" />
      <h2 className="page-title">Job Day Sheet</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field">
            <label>Sending customer</label>
            <input value={form.sendCustomer} onChange={e => update('sendCustomer', e.target.value)} required />
          </div>
          <div className="field">
            <label>Sending address</label>
            <input value={form.sendAddress} onChange={e => update('sendAddress', e.target.value)} required />
          </div>
          <div className="field">
            <label>Receiving customer</label>
            <input value={form.recvCustomer} onChange={e => update('recvCustomer', e.target.value)} required />
          </div>
          <div className="field">
            <label>Receiving address</label>
            <input value={form.recvAddress} onChange={e => update('recvAddress', e.target.value)} required />
          </div>
          <div className="field">
            <label>Product picking up</label>
            <input value={form.product} onChange={e => update('product', e.target.value)} required />
          </div>
          <div className="field">
            <label>Reference numbers</label>
            <input value={form.reference} onChange={e => update('reference', e.target.value)} required />
          </div>
          <div className="field full">
            <label>Weight of items</label>
            <input value={form.weight} onChange={e => update('weight', e.target.value)} required />
          </div>
        </div>

        <button type="submit" disabled={!canSubmit}>Save day sheet</button>
      </form>
    </div>
  )
}

function App() {
  const [page, setPage] = useState<'fit' | 'daysheet'>('fit')

  return (
    <div className="login-wrapper">
      {page === 'fit' ? (
        <FitToDrivePage onComplete={() => setPage('daysheet')} />
      ) : (
        <JobDaySheetPage />
      )}
    </div>
  )
}

export default App
