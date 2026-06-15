import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, Plus } from 'lucide-react'

export default function CustomDropdown({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  allowCustom = true,
  label,
  required = false,
  optional = false,
}) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [customMode, setCustomMode] = useState(false)
  const [customText, setCustomText] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = options.filter(o => {
    const text = typeof o === 'string' ? o : `${o.label} ${o.desc || ''}`
    return text.toLowerCase().includes(search.toLowerCase())
  })

  const displayValue = value
    ? (typeof value === 'string' ? value : value.label)
    : null

  const handleSelect = (opt) => {
    onChange(opt)
    setOpen(false)
    setSearch('')
    setCustomMode(false)
  }

  const handleCustomConfirm = () => {
    if (customText.trim()) {
      onChange({ label: customText.trim(), custom: true })
      setCustomText('')
      setCustomMode(false)
      setOpen(false)
    }
  }

  return (
    <div ref={ref} className="dropdown-wrapper">
      {label && (
        <label className="field-label" style={{ display: 'flex', marginBottom: 5 }}>
          {required && <span className="req-dot" />}
          {label}
          {optional && <span className="optional">(optional)</span>}
        </label>
      )}

      <div
        className={`select-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setOpen(!open)}
      >
        <span className={`select-value ${!displayValue ? 'placeholder' : ''}`}>
          {displayValue || placeholder}
        </span>
        <ChevronDown className="chevron" />
      </div>

      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-search">
            <input
              autoFocus
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {filtered.length > 0 && (
            <>
              {options[0]?.section && renderSections(filtered, value, handleSelect)}
              {!options[0]?.section && filtered.map((opt, i) => {
                const label = typeof opt === 'string' ? opt : opt.label
                const emoji = typeof opt === 'object' ? opt.emoji : null
                const desc  = typeof opt === 'object' ? opt.desc  : null
                const isSelected = displayValue === label
                return (
                  <div
                    key={i}
                    className={`dropdown-option ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelect(opt)}
                  >
                    {emoji && <span className="option-icon">{emoji}</span>}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div>{label}</div>
                      {desc && (
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                          {desc}
                        </div>
                      )}
                    </div>
                    {isSelected && <Check className="check-icon" />}
                  </div>
                )
              })}
            </>
          )}

          {filtered.length === 0 && !allowCustom && (
            <div style={{ padding: '12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              No results found
            </div>
          )}

          {allowCustom && !customMode && (
            <div
              className="dropdown-option custom-entry"
              onClick={(e) => { e.stopPropagation(); setCustomMode(true) }}
            >
              <Plus size={14} style={{ flexShrink: 0 }} />
              Enter a custom value
            </div>
          )}

          {allowCustom && customMode && (
            <div style={{ padding: '8px 10px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
              <input
                autoFocus
                className="input"
                style={{ flex: 1, fontSize: 13 }}
                placeholder="Type custom value..."
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCustomConfirm()}
                onClick={(e) => e.stopPropagation()}
              />
              <button
                className="btn btn-primary"
                style={{ padding: '8px 12px', fontSize: 12 }}
                onClick={(e) => { e.stopPropagation(); handleCustomConfirm() }}
              >
                Add
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function renderSections(opts, value, onSelect) {
  const sections = {}
  opts.forEach(opt => {
    const s = opt.section || 'Other'
    if (!sections[s]) sections[s] = []
    sections[s].push(opt)
  })
  return Object.entries(sections).map(([section, items]) => (
    <div key={section}>
      <div className="dropdown-section-label">{section}</div>
      {items.map((opt, i) => {
        const isSelected = value?.label === opt.label
        return (
          <div
            key={i}
            className={`dropdown-option ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(opt)}
          >
            {opt.emoji && <span className="option-icon">{opt.emoji}</span>}
            <div style={{ flex: 1 }}>
              <div>{opt.label}</div>
              {opt.desc && (
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{opt.desc}</div>
              )}
            </div>
            {isSelected && <Check className="check-icon" />}
          </div>
        )
      })}
    </div>
  ))
}
