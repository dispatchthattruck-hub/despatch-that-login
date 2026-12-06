import { useState, useRef, useEffect } from 'react'
import './App.css'

type Job = {
  id: number
  jobNumber: string
  sendCustomer: string
  sendContact: string
  sendPhone: string
  sendAddress: string
  sendSuburb: string
  sendArrive: string
  sendDepart: string
  recvCustomer: string
  recvContact: string
  recvPhone: string
  recvAddress: string
  recvSuburb: string
  recvArrive: string
  recvDepart: string
  product: string
  reference: string
  weight: string
  selected: boolean
}

type RunStop = Job & {
  bgSendArrive?: string
  bgSendDepart?: string
  bgRecvArrive?: string
  bgRecvDepart?: string
  sendSignature?: string
  recvSignature?: string
}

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

function SignaturePad({ label, onChange }: { label: string; onChange: (data: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.strokeStyle = '#00d4c8'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
  }, [])

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    drawing.current = true
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const move = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawing.current) return
    e.preventDefault()
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const end = () => {
    if (!drawing.current) return
    drawing.current = false
    const data = canvasRef.current!.toDataURL()
    onChange(data)
  }

  const clear = () => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    onChange('')
  }

  return (
    <div className="sig-block">
      <div className="sig-header">
        <span className="label">{label}</span>
        <button type="button" className="clear-sig" onClick={clear}>Clear</button>
      </div>
      <canvas
        ref={canvasRef}
        width={340}
        height={120}
        className="sig-canvas"
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
      />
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

function JobDaySheetPage({ onContinue, setSelectedJobs }: {
  onContinue: () => void
  setSelectedJobs: (jobs: Job[]) => void
}) {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      jobNumber: 'DT-20261206-001',
      sendCustomer: 'Acme Metals',
      sendContact: 'James Carter',
      sendPhone: '0412 345 678',
      sendAddress: '12 Industrial Rd',
      sendSuburb: 'Smithfield NSW 2164',
      sendArrive: '',
      sendDepart: '',
      recvCustomer: 'Harbour Steel',
      recvContact: 'Sarah Chen',
      recvPhone: '0423 987 654',
      recvAddress: '45 Wharf St',
      recvSuburb: 'Port Botany NSW 2036',
      recvArrive: '',
      recvDepart: '',
      product: 'Steel coil',
      reference: 'PO-88421',
      weight: '18.4 t',
      selected: false,
    },
    {
      id: 2,
      jobNumber: 'DT-20261206-002',
      sendCustomer: 'Pacific Timber',
      sendContact: 'Mark Wilson',
      sendPhone: '0431 222 111',
      sendAddress: '88 Mill Rd',
      sendSuburb: 'Ingleburn NSW 2565',
      sendArrive: '',
      sendDepart: '',
      recvCustomer: 'Coastal Build',
      recvContact: 'Lisa Nguyen',
      recvPhone: '0455 888 999',
      recvAddress: '3 Dock Ave',
      recvSuburb: 'Wollongong NSW 2500',
      recvArrive: '',
      recvDepart: '',
      product: 'Hardwood packs',
      reference: 'PO-90112',
      weight: '12.1 t',
      selected: false,
    },
  ])

  const selectJob = (id: number) => {
    const updated = jobs.map(j => j.id === id ? { ...j, selected: true } : j)
    setJobs(updated)
    setSelectedJobs(updated.filter(j => j.selected))
  }

  const hasSelected = jobs.some(j => j.selected)

  return (
    <div className="login-card fit-page">
      <Logo size="small" />
      <h2 className="page-title">Job Day Sheet</h2>

      {jobs.map((job) => (
        <div key={job.id} className={`job-block ${job.selected ? 'selected' : ''}`}>
          <div className="job-header">
            <span className="job-number">{job.jobNumber}</span>
            {job.selected ? (
              <span className="added-badge">Added to run sheet</span>
            ) : (
              <button type="button" className="select-btn" onClick={() => selectJob(job.id)}>
                Select
              </button>
            )}
          </div>
          <div className="job-details">
            <div className="detail-row"><span className="label">Sending customer</span><span>{job.sendCustomer}</span></div>
            <div className="detail-row"><span className="label">Sending contact</span><span>{job.sendContact}</span></div>
            <div className="detail-row"><span className="label">Sending phone</span><span>{job.sendPhone}</span></div>
            <div className="detail-row"><span className="label">Sending address</span><span>{job.sendAddress}, {job.sendSuburb}</span></div>
            <div className="detail-row"><span className="label">Receiving customer</span><span>{job.recvCustomer}</span></div>
            <div className="detail-row"><span className="label">Receiving contact</span><span>{job.recvContact}</span></div>
            <div className="detail-row"><span className="label">Receiving phone</span><span>{job.recvPhone}</span></div>
            <div className="detail-row"><span className="label">Receiving address</span><span>{job.recvAddress}, {job.recvSuburb}</span></div>
            <div className="detail-row"><span className="label">Product</span><span>{job.product}</span></div>
            <div className="detail-row"><span className="label">Reference</span><span>{job.reference}</span></div>
            <div className="detail-row"><span className="label">Weight</span><span>{job.weight}</span></div>
          </div>
        </div>
      ))}

      <button type="button" disabled={!hasSelected} onClick={onContinue}>
        Continue to Run Sheet
      </button>
    </div>
  )
}

function RunSheetPage({ jobs }: { jobs: Job[] }) {
  const [stops, setStops] = useState<RunStop[]>(jobs)

  const stamp = () => new Date().toISOString()

  const updateTime = (id: number, field: 'sendArrive' | 'sendDepart' | 'recvArrive' | 'recvDepart', value: string) => {
    setStops(prev => prev.map(s => {
      if (s.id !== id) return s
      const bgKey = field === 'sendArrive' ? 'bgSendArrive'
        : field === 'sendDepart' ? 'bgSendDepart'
        : field === 'recvArrive' ? 'bgRecvArrive'
        : 'bgRecvDepart'
      return { ...s, [field]: value, [bgKey]: stamp() }
    }))
  }

  const updateSig = (id: number, field: 'sendSignature' | 'recvSignature', data: string) => {
    setStops(prev => prev.map(s => s.id === id ? { ...s, [field]: data } : s))
  }

  return (
    <div className="login-card fit-page">
      <Logo size="small" />
      <h2 className="page-title">Driver Run Sheet</h2>

      {stops.length === 0 ? (
        <p className="hard-rule">No jobs selected</p>
      ) : (
        stops.map((job, index) => (
          <div key={job.id} className="job-block selected">
            <div className="job-header">
              <span className="job-number">Stop {index + 1} — {job.jobNumber}</span>
            </div>
            <div className="job-details">
              <div className="detail-row"><span className="label">Pickup address</span><span>{job.sendAddress}, {job.sendSuburb}</span></div>
              <div className="detail-row time-row">
                <span className="label">Arrive</span>
                <input type="time" value={job.sendArrive} onChange={e => updateTime(job.id, 'sendArrive', e.target.value)} />
              </div>
              <div className="detail-row time-row">
                <span className="label">Depart</span>
                <input type="time" value={job.sendDepart} onChange={e => updateTime(job.id, 'sendDepart', e.target.value)} />
              </div>
              <SignaturePad label="Sending customer signature" onChange={data => updateSig(job.id, 'sendSignature', data)} />
              <div className="detail-row"><span className="label">Delivery address</span><span>{job.recvAddress}, {job.recvSuburb}</span></div>
              <div className="detail-row time-row">
                <span className="label">Arrive</span>
                <input type="time" value={job.recvArrive} onChange={e => updateTime(job.id, 'recvArrive', e.target.value)} />
              </div>
              <div className="detail-row time-row">
                <span className="label">Depart</span>
                <input type="time" value={job.recvDepart} onChange={e => updateTime(job.id, 'recvDepart', e.target.value)} />
              </div>
              <SignaturePad label="Receiving customer signature" onChange={data => updateSig(job.id, 'recvSignature', data)} />
            </div>
          </div>
        ))
      )}
    </div>
  )
}

function App() {
  const [page, setPage] = useState<'fit' | 'daysheet' | 'runsheet'>('fit')
  const [selectedJobs, setSelectedJobs] = useState<Job[]>([])

  return (
    <div className="login-wrapper">
      {page === 'fit' && (
        <FitToDrivePage onComplete={() => setPage('daysheet')} />
      )}
      {page === 'daysheet' && (
        <JobDaySheetPage
          onContinue={() => setPage('runsheet')}
          setSelectedJobs={setSelectedJobs}
        />
      )}
      {page === 'runsheet' && (
        <RunSheetPage jobs={selectedJobs} />
      )}
    </div>
  )
}

export default App
