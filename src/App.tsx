import { useState } from 'react'
import './App.css'

function Logo() {
  return (
    <div className="logo">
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

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Email and password required')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setError('Demo only - no backend yet')
    }, 800)
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <Logo />
        <p className="subtitle">Sign in to continue</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
