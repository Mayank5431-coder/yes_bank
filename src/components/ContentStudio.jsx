import { useState, useRef } from 'react'
import {
  Image, User, Package, FileText, MessageSquare, Mail,
  Upload, X, RefreshCw, Download, Sparkles, ChevronRight,
  Check, SmartphoneNfc, AtSign, Layers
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
  { id: 'instagram', label: 'Instagram', icon: AtSign,        color: '#e1306c' },
  { id: 'linkedin',  label: 'LinkedIn',  icon: Layers,        color: '#0a66c2' },
]

/* ── Main Component ── */
export default function ContentStudio() {
  const toast = useToast()

  /* Form state */
  const [image, setImage]           = useState(null)
  const [imageName, setImageName]   = useState('')
  const [dragOver, setDragOver]     = useState(false)
  const [role, setRole]             = useState(null)
  const [product, setProduct]       = useState(null)
  const [context, setContext]       = useState('')
  const [mode, setMode]             = useState('poster')
  const [channels, setChannels]     = useState(['sms'])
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
    if (mode === 'poster' && !image) {
      toast('Please upload a background image for the poster.', 'error'); return
    }
    if (!role) { toast('Please select a target audience role.', 'error'); return }
    if (!product) { toast('Please select a product type.', 'error'); return }
    if (mode === 'poster' && channels.length === 0) {
      toast('Please select at least one channel.', 'error'); return
    }

    setLoading(true); setResult(null)
    await new Promise(r => setTimeout(r, 2200))
    setLoading(false)

    const roleLabel    = role?.label    || role
    const productLabel = product?.label || product
    const ch = channels.join(', ')

    if (mode === 'poster') {
      setResult({
        type: 'poster',
        message: `Poster generated for ${roleLabel}s promoting ${productLabel} across ${ch}.`,
        preview: image,
      })
      toast('Poster generated successfully!', 'success')
    } else if (mode === 'sms') {
      setResult({
        type: 'sms',
        message: `Dear ${roleLabel},\n\nDiscover Yes Bank's exclusive ${productLabel} — tailored for professionals like you. ${context ? context + '\n\n' : ''}Enjoy preferential rates & instant approval.\n\nApply now: yesbank.in | Helpline: 1800-200-8844\n\n-Yes Bank. Experience Our Expertise.`,
      })
      toast('SMS content generated!', 'success')
    } else {
      setResult({
        type: 'email',
        subject: `Exclusive ${productLabel} Offer for ${roleLabel}s | Yes Bank`,
        message: `Dear Valued Customer,\n\nAs a respected ${roleLabel}, you deserve the best in banking. Yes Bank is pleased to offer you an exclusive ${productLabel} with benefits designed just for you.\n\n${context ? `About your requirement: ${context}\n\n` : ''}✅ Competitive interest rates\n✅ Minimal documentation\n✅ Dedicated relationship manager\n✅ Priority service at all branches\n\nTo apply or know more, visit yesbank.in or call 1800-200-8844.\n\nWarm regards,\nYes Bank Marketing Team`,
      })
      toast('Email content generated!', 'success')
    }
  }

  const handleReset = () => {
    setImage(null); setImageName(''); setRole(null); setProduct(null)
    setContext(''); setMode('poster'); setChannels(['sms']); setResult(null)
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
                  <div className="sub-panel-label">Select distribution channels for this poster</div>
                  <div className="channel-grid">
                    {CHANNELS.map(ch => (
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
            {result.type === 'poster' ? 'Poster Preview' :
             result.type === 'sms'    ? 'Generated SMS Content' :
                                        'Generated Email Content'}
          </div>
          <div className="card-description">Your Yes Bank content is ready to use</div>
        </div>
      </div>
      <div className="card-body">
        {result.type === 'poster' && (
          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="image-preview-wrap" style={{ marginBottom: 12 }}>
                <img src={result.preview} alt="Generated poster" />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,48,135,0.35) 0%, transparent 40%, transparent 60%, rgba(0,48,135,0.55) 100%)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  padding: '18px 20px',
                }}>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>
                    YES BANK — EXPERIENCE OUR EXPERTISE
                  </div>
                  <div style={{ color: '#fff', fontSize: 20, fontWeight: 800, lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                    {result.message.split(' promoting ')[1]?.split(' across')[0] || 'Exclusive Offer'}
                  </div>
                  <div style={{ color: 'var(--yes-gold-light)', fontSize: 12, marginTop: 6, fontWeight: 600 }}>
                    Apply today · yesbank.in
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {result.message}
              </p>
            </div>
          </div>
        )}

        {(result.type === 'sms' || result.type === 'email') && (
          <>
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
          </>
        )}

        <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={copyText}>
            Copy to Clipboard
          </button>
          <button className="btn btn-primary">
            <Download className="btn-icon" />
            Download
          </button>
        </div>
      </div>
    </div>
  )
}
