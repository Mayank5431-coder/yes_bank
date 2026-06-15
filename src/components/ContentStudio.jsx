import { useState, useRef } from 'react'
import {
  Image, User, Package, FileText, MessageSquare, Mail,
  Upload, X, RefreshCw, Download, Sparkles, ChevronRight,
  Check, SmartphoneNfc, AtSign, Layers, Share2
} from 'lucide-react'
import CustomDropdown from './CustomDropdown.jsx'
import { useToast } from './ToastProvider.jsx'

/* ── Data ── */
const ROLES = [
  { section: 'Healthcare', label: 'Doctor',        emoji: '👨‍⚕️', desc: 'Medical practitioners' },
  { section: 'Healthcare', label: 'Nurse',          emoji: '👩‍⚕️', desc: 'Nursing staff' },
  { section: 'Healthcare', label: 'Pharmacist',     emoji: '💊',  desc: 'Pharmaceutical professionals' },
  { section: 'Education',  label: 'Teacher',        emoji: '👩‍🏫', desc: 'School educators' },
  { section: 'Education',  label: 'Professor',      emoji: '👨‍🎓', desc: 'College & university faculty' },
  { section: 'Education',  label: 'Student',        emoji: '🎓',  desc: 'Students & scholars' },
  { section: 'Business',   label: 'Entrepreneur',   emoji: '💼',  desc: 'Business owners & founders' },
  { section: 'Business',   label: 'CA / Auditor',   emoji: '📊',  desc: 'Chartered accountants' },
  { section: 'Government', label: 'Govt. Employee', emoji: '🏛️', desc: 'Central & state employees' },
  { section: 'Government', label: 'Defence Personnel', emoji: '🎖️', desc: 'Army, Navy, Air Force' },
  { section: 'Other',      label: 'Self-Employed',  emoji: '🔧',  desc: 'Freelancers & consultants' },
  { section: 'Other',      label: 'Retired',        emoji: '🏡',  desc: 'Senior citizens' },
]

const PRODUCTS = [
  { section: 'Loans',       label: 'Home Loan',          emoji: '🏠', desc: 'Up to ₹5Cr, competitive rates' },
  { section: 'Loans',       label: 'Personal Loan',       emoji: '💵', desc: 'Quick disbursal, no collateral' },
  { section: 'Loans',       label: 'Car Loan',            emoji: '🚗', desc: 'New & pre-owned vehicles' },
  { section: 'Loans',       label: 'Education Loan',      emoji: '📚', desc: 'Domestic & international studies' },
  { section: 'Loans',       label: 'Business Loan',       emoji: '🏢', desc: 'MSME & corporate financing' },
  { section: 'Deposits',    label: 'Fixed Deposit',       emoji: '🏦', desc: 'Up to 7.75% p.a. interest' },
  { section: 'Deposits',    label: 'Recurring Deposit',   emoji: '📈', desc: 'Regular monthly investment' },
  { section: 'Deposits',    label: 'Savings Account',     emoji: '💰', desc: 'High-yield savings account' },
  { section: 'Cards',       label: 'Credit Card',         emoji: '💳', desc: 'Rewards, travel & cashback' },
  { section: 'Cards',       label: 'Debit Card',          emoji: '💴', desc: 'Contactless & chip-enabled' },
  { section: 'Insurance',   label: 'Life Insurance',      emoji: '🛡️', desc: 'Term & whole life plans' },
  { section: 'Insurance',   label: 'Health Insurance',    emoji: '🏥', desc: 'Family floater & individual' },
  { section: 'Investments', label: 'Mutual Fund',         emoji: '📊', desc: 'SIP & lumpsum investments' },
  { section: 'Investments', label: 'Demat Account',       emoji: '📉', desc: 'Equity & derivatives trading' },
]

const CHANNELS = [
  { id: 'sms',       label: 'SMS',       icon: SmartphoneNfc, color: '#10b981' },
  { id: 'whatsapp',  label: 'WhatsApp',  icon: MessageSquare, color: '#25d366' },
  { id: 'email',     label: 'Email',     icon: Mail,          color: '#f5a623' },
  { id: 'twitter',   label: 'Twitter',   icon: Share2,        color: '#1da1f2' },
  { id: 'instagram', label: 'Instagram', icon: AtSign,        color: '#e1306c' },
  { id: 'linkedin',  label: 'LinkedIn',  icon: Layers,        color: '#0a66c2' },
]

// Poster ad generation is supported only for channels that have backend templates
const POSTER_CHANNELS = CHANNELS.filter(ch => ['email', 'whatsapp', 'twitter'].includes(ch.id))

/* ── Main Component ── */
export default function ContentStudio() {
  const toast = useToast()

  /* Form state */
  const [image, setImage]           = useState(null)
  const [imageName, setImageName]   = useState('')
  const [imageFile, setImageFile]   = useState(null)
  const [dragOver, setDragOver]     = useState(false)
  const [role, setRole]             = useState(null)
  const [product, setProduct]       = useState(null)
  const [context, setContext]       = useState('')
  const [mode, setMode]             = useState('poster')
  const [channels, setChannels]     = useState(['whatsapp'])
  const [loading, setLoading]       = useState(false)
  const [result, setResult]         = useState(null)
  const fileRef = useRef(null)

  /* Handlers */
  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      toast('Please select a valid image file.', 'error'); return
    }
    const url = URL.createObjectURL(file)
    setImage(url)
    setImageName(file.name)
    setImageFile(file)
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }

  const toggleChannel = (id) => {
    setChannels(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    )
  }

  const handleGenerate = async () => {
    if (!role) { toast('Please select a target audience role.', 'error'); return }
    if (!product) { toast('Please select a product type.', 'error'); return }

    const roleLabel    = role?.label    || role
    const productLabel = product?.label || product

    setLoading(true); setResult(null)

    try {
      if (mode === 'poster') {
        if (!imageFile) {
          toast('Please upload a background image for the poster.', 'error')
          setLoading(false); return
        }
        const posterChannels = channels.filter(c => ['email', 'whatsapp', 'twitter'].includes(c))
        if (posterChannels.length === 0) {
          toast('Select Email, WhatsApp or Twitter channel for poster generation.', 'error')
          setLoading(false); return
        }

        const ads = []
        for (const adType of posterChannels) {
          const formData = new FormData()
          formData.append('image', imageFile)
          formData.append('target_audience', roleLabel)
          formData.append('product_type', productLabel)
          formData.append('ad_type', adType)

          const res = await fetch('/api/generate/ad', { method: 'POST', body: formData })
          if (!res.ok) {
            const err = await res.json().catch(() => ({}))
            throw new Error(err.detail || `Server error ${res.status}`)
          }
          const blob = await res.blob()
          ads.push({ adType, url: URL.createObjectURL(blob) })
        }

        setResult({ type: 'poster', ads })
        toast('Ad poster generated!', 'success')

      } else if (mode === 'sms') {
        const res = await fetch('/api/generate/sms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ target_role: roleLabel, product_name: productLabel, context }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.detail || `Server error ${res.status}`)
        }
        const data = await res.json()
        setResult({ type: 'sms', message: data.sms_text, charCount: data.character_count })
        toast('SMS content generated!', 'success')

      } else {
        const res = await fetch('/api/generate/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ target_role: roleLabel, product_name: productLabel, context }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.detail || `Server error ${res.status}`)
        }
        const data = await res.json()
        setResult({ type: 'email', subject: data.subject, message: data.body })
        toast('Email content generated!', 'success')
      }
    } catch (err) {
      toast(`Generation failed: ${err.message}`, 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setImage(null); setImageName(''); setImageFile(null)
    setRole(null); setProduct(null)
    setContext(''); setMode('poster'); setChannels(['whatsapp']); setResult(null)
    toast('Form reset.', 'info')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Step 1: Audience & Product ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon blue"><User size={18} /></div>
          <div>
            <div className="card-title">Audience & Product</div>
            <div className="card-description">Define who you're targeting and which product to promote</div>
          </div>
        </div>
        <div className="card-body">
          <div className="form-grid">
            <div className="field">
              <CustomDropdown
                label="Target Audience Role"
                required
                options={ROLES}
                value={role}
                onChange={setRole}
                placeholder="e.g. Doctor, Teacher, Student…"
              />
            </div>
            <div className="field">
              <CustomDropdown
                label="Product Type"
                required
                options={PRODUCTS}
                value={product}
                onChange={setProduct}
                placeholder="e.g. Home Loan, Credit Card…"
              />
            </div>
            <div className="field form-full">
              <label className="field-label">
                Additional Context
                <span className="optional">(optional)</span>
              </label>
              <textarea
                className="textarea"
                placeholder="Describe any specific details, offers, campaign goals, or key messages you want included in the content…"
                value={context}
                onChange={e => setContext(e.target.value)}
                rows={3}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Step 2: Generation Mode ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-icon gold"><Sparkles size={18} /></div>
          <div>
            <div className="card-title">What would you like to generate?</div>
            <div className="card-description">Choose the type of marketing content to create</div>
          </div>
        </div>
        <div className="card-body">
          <div className="mode-tabs">
            <ModeTab
              id="poster"
              active={mode === 'poster'}
              icon={<Image size={20} />}
              iconClass="poster"
              title="Generate Poster"
              desc="Upload a background image and create a branded marketing poster for digital channels"
              onClick={() => setMode('poster')}
            />
            <ModeTab
              id="sms"
              active={mode === 'sms'}
              icon={<MessageSquare size={20} />}
              iconClass="sms"
              title="Generate SMS"
              desc="Create a concise, high-converting SMS message personalised to your audience"
              onClick={() => setMode('sms')}
            />
            <ModeTab
              id="email"
              active={mode === 'email'}
              icon={<Mail size={20} />}
              iconClass="email"
              title="Generate Email"
              desc="Compose a professional HTML-ready email with subject line and body copy"
              onClick={() => setMode('email')}
            />
          </div>

          {/* Poster sub-options */}
          {mode === 'poster' && (
            <div style={{ marginTop: 18 }}>
              <ImageUpload
                image={image}
                imageName={imageName}
                dragOver={dragOver}
                setDragOver={setDragOver}
                onFile={handleFile}
                onRemove={() => { setImage(null); setImageName('') }}
                fileRef={fileRef}
              />
              <div style={{ marginTop: 16 }}>
                <div className="sub-panel">
                  <div className="sub-panel-label">Select ad format (Email, WhatsApp or Twitter)</div>
                  <div className="channel-grid">
                    {POSTER_CHANNELS.map(ch => (
                      <ChannelPill
                        key={ch.id}
                        ch={ch}
                        active={channels.includes(ch.id)}
                        onToggle={() => toggleChannel(ch.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SMS hint */}
          {mode === 'sms' && (
            <div className="sub-panel" style={{ marginTop: 18 }}>
              <div className="sub-panel-label">SMS generation settings</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { label: '160 chars', desc: 'Standard SMS' },
                  { label: '320 chars', desc: 'Long SMS (2 parts)' },
                  { label: 'DLT compliant', desc: 'Regulatory format' },
                ].map(s => (
                  <div
                    key={s.label}
                    className="channel-pill active"
                    style={{ borderRadius: 8, padding: '7px 12px' }}
                  >
                    <span style={{ fontSize: 12 }}>{s.label}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Email hint */}
          {mode === 'email' && (
            <div className="sub-panel" style={{ marginTop: 18 }}>
              <div className="sub-panel-label">Email generation settings</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Professional tone', 'Yes Bank branding', 'CTA included', 'Mobile-optimised'].map(t => (
                  <span key={t} className="badge-pill badge-blue" style={{ borderRadius: 8 }}>{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action bar */}
        <div className="action-bar">
          <div className="action-bar-left">
            <button className="btn btn-outline" onClick={handleReset} disabled={loading}>
              <RefreshCw className="btn-icon" />
              Reset
            </button>
          </div>
          <div className="action-bar-right">
            <button
              className="btn btn-gold btn-lg"
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading
                ? <><RefreshCw className="btn-icon spin" /> Generating…</>
                : <><Sparkles className="btn-icon" /> Generate Content</>
              }
            </button>
          </div>
        </div>
      </div>

      {/* ── Result ── */}
      {result && <ResultPanel result={result} onCopy={() => toast('Copied to clipboard!', 'success')} />}
    </div>
  )
}

/* ── Sub-components ── */

function ModeTab({ active, icon, iconClass, title, desc, onClick }) {
  return (
    <div className={`mode-tab ${active ? 'active' : ''}`} onClick={onClick}>
      <div className="mode-tab-head">
        <div className={`mode-icon ${iconClass}`}>{icon}</div>
        <div className="mode-radio">
          <div className="mode-radio-dot" />
        </div>
      </div>
      <div>
        <div className="mode-tab-title">{title}</div>
        <div className="mode-tab-desc">{desc}</div>
      </div>
    </div>
  )
}

function ImageUpload({ image, imageName, dragOver, setDragOver, onFile, onRemove, fileRef }) {
  if (image) {
    return (
      <div className="image-preview-wrap">
        <img src={image} alt="Uploaded background" />
        <div className="image-preview-overlay">
          <button className="preview-btn white" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> Replace
          </button>
          <button className="preview-btn red" onClick={onRemove}>
            <X size={14} /> Remove
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={e => onFile(e.target.files[0])}
        />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
          padding: '20px 14px 10px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <Image size={13} style={{ color: 'rgba(255,255,255,0.7)' }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>
            {imageName}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`image-upload-area ${dragOver ? 'drag-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); onFile(e.dataTransfer.files[0]) }}
    >
      <input
        type="file"
        accept="image/*"
        onChange={e => onFile(e.target.files[0])}
      />
      <div className="upload-icon-wrap">
        <Upload size={24} />
      </div>
      <div>
        <div className="upload-title">Upload Poster Background Image</div>
        <p className="upload-hint">
          <span>Click to browse</span> or drag & drop your image here
        </p>
      </div>
      <div className="upload-formats">
        {['PNG', 'JPG', 'JPEG', 'WEBP', 'SVG'].map(f => (
          <span key={f} className="format-tag">{f}</span>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
        Recommended: 1080 × 1080 px or 1200 × 628 px
      </p>
    </div>
  )
}

function ChannelPill({ ch, active, onToggle }) {
  const Icon = ch.icon
  return (
    <div
      className={`channel-pill ${active ? 'active' : ''}`}
      onClick={onToggle}
      style={{ '--ch-color': ch.color }}
    >
      <Icon size={14} style={{ color: active ? ch.color : undefined, flexShrink: 0 }} />
      {ch.label}
      {active && (
        <span className="pill-check">
          <Check size={9} />
        </span>
      )}
    </div>
  )
}

function ResultPanel({ result, onCopy }) {
  const copyText = () => {
    navigator.clipboard.writeText(result.message)
    onCopy()
  }

  return (
    <div className="card" style={{ borderColor: '#a7f3d0', boxShadow: '0 0 0 3px rgba(16,185,129,0.08)' }}>
      <div className="card-header">
        <div className="card-icon green"><Sparkles size={18} /></div>
        <div>
          <div className="card-title" style={{ color: '#065f46' }}>
            {result.type === 'poster' ? 'Generated Ad Poster' :
             result.type === 'sms'    ? 'Generated SMS Content' :
                                        'Generated Email Content'}
          </div>
          <div className="card-description">Your YES Bank content is ready to use</div>
        </div>
      </div>
      <div className="card-body">

        {result.type === 'poster' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {result.ads.map(({ adType, url }) => (
              <div key={adType}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: 'var(--yes-blue)',
                  marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1,
                }}>
                  {adType === 'email'    ? 'Email Ad (1920 × 1080)'  :
                   adType === 'whatsapp' ? 'WhatsApp Ad (1080 × 1920)' :
                                          'Twitter Ad (1161 × 651)'}
                </div>
                <div className="image-preview-wrap" style={{ marginBottom: 10 }}>
                  <img src={url} alt={`${adType} ad poster`} style={{ objectFit: 'contain' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <a href={url} download={`yes-bank-${adType}-ad.png`} style={{ textDecoration: 'none' }}>
                    <button className="btn btn-primary">
                      <Download className="btn-icon" />
                      Download {adType === 'email' ? 'Email' : adType === 'whatsapp' ? 'WhatsApp' : 'Twitter'} Ad
                    </button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {(result.type === 'sms' || result.type === 'email') && (
          <>
            {result.type === 'sms' && result.charCount !== undefined && (
              <div style={{ marginBottom: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="badge-pill badge-blue" style={{ borderRadius: 8 }}>
                  {result.charCount} characters
                </span>
                <span className="badge-pill" style={{
                  borderRadius: 8,
                  background: result.charCount <= 160 ? '#d1fae5' : '#fef3c7',
                  color: result.charCount <= 160 ? '#065f46' : '#92400e',
                }}>
                  {result.charCount <= 160 ? 'Standard SMS (1 part)' : 'Long SMS (2 parts)'}
                </span>
              </div>
            )}
            {result.type === 'email' && result.subject && (
              <div style={{
                padding: '10px 14px', background: 'rgba(0,48,135,0.05)',
                borderRadius: 8, marginBottom: 12, border: '1px solid rgba(0,48,135,0.1)',
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--yes-blue)', marginBottom: 3 }}>SUBJECT LINE</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{result.subject}</div>
              </div>
            )}
            <pre style={{
              background: '#f9fafb', border: '1px solid var(--border)',
              borderRadius: 10, padding: '16px', fontSize: 13.5,
              lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word',
              fontFamily: 'inherit', color: 'var(--text-primary)',
              margin: 0,
            }}>
              {result.message}
            </pre>
            <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={copyText}>
                Copy to Clipboard
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  )
}
