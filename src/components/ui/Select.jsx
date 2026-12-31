import { Children, isValidElement, useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

function parseOptions(children) {
  const options = []
  Children.forEach(children, (child) => {
    if (!isValidElement(child) || child.type !== 'option') return
    const rawText = Children.toArray(child.props.children).join('')
    const val = child.props.value !== undefined ? String(child.props.value) : rawText
    options.push({
      value: val,
      label: rawText || val,
      disabled: Boolean(child.props.disabled),
    })
  })
  return options
}

export default function Select({
  value = '',
  onChange,
  children,
  className = '',
  required = false,
  'aria-label': ariaLabel,
  'data-no-translate': noTranslate,
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const options = useMemo(() => parseOptions(children), [children])
  const currentValue = value === undefined || value === null ? '' : String(value)
  const selected = options.find((opt) => opt.value === currentValue) || options[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const pick = (opt) => {
    if (opt.disabled) return
    setOpen(false)
    onChange?.({ target: { value: opt.value } })
  }

  return (
    <div
      ref={rootRef}
      className={`wm-select ${open ? 'open' : ''} ${className}`}
      data-no-translate={noTranslate}
    >
      {required && (
        <input
          tabIndex={-1}
          aria-hidden="true"
          required
          value={currentValue}
          onChange={() => {}}
          className="wm-select-hidden-input"
        />
      )}
      <button
        type="button"
        className="wm-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={!currentValue && selected?.value === '' ? 'placeholder' : ''}>
          {selected?.label || 'Select'}
        </span>
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="wm-select-menu" role="listbox" data-no-translate={noTranslate}>
          {options.map((opt) => {
            const isActive = opt.value === currentValue
            return (
              <button
                key={`${opt.value}-${opt.label}`}
                type="button"
                role="option"
                aria-selected={isActive}
                disabled={opt.disabled}
                className={`wm-select-option ${isActive ? 'active' : ''}`}
                onClick={() => pick(opt)}
              >
                <span>{opt.label}</span>
                {isActive && <Check size={14} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
