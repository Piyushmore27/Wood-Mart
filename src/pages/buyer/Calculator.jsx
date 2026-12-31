import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { jsPDF } from 'jspdf'
import {
  ChevronDown, Copy, Download, History, MessageCircle, Minus, Plus,
  RefreshCw, Share2, Trash2,
} from 'lucide-react'
import Header from '../../components/layout/Header'
import Select from '../../components/ui/Select'
import { useStore } from '../../store/useStore'

const UNIT_METRES = {
  mm: 0.001,
  cm: 0.01,
  inch: 0.0254,
  feet: 0.3048,
  metre: 1,
}

const createRow = (tab, index = 1) => ({
  id: `${tab}-${Date.now()}-${index}-${Math.random()}`,
  name: tab === 'sheet' ? `Sheet ${index}` : tab === 'log' ? `Log ${index}` : `Piece ${index}`,
  length: '',
  width: '',
  thickness: '',
  girth: '',
  qty: 1,
  lengthUnit: tab === 'log' ? 'feet' : 'inch',
  widthUnit: 'inch',
  thicknessUnit: 'inch',
  girthUnit: 'inch',
  rate: '',
  rateBasis: tab === 'sheet' ? 'sq m' : tab === 'log' ? 'CFT' : 'CFT',
})

export default function Calculator() {
  const navigate = useNavigate()
  const { toast, sendEnquiry } = useStore()
  const [tab, setTab] = useState('sawn')
  const [rows, setRows] = useState({ sawn: [createRow('sawn')], log: [createRow('log')], sheet: [createRow('sheet')], reverse: [createRow('reverse')] })
  const [woodType, setWoodType] = useState('Teak')
  const [wastage, setWastage] = useState('')
  const [gst, setGst] = useState('')
  const [transport, setTransport] = useState('')
  const [density, setDensity] = useState('')
  const [logMethod, setLogMethod] = useState('True Cylinder')
  const [targetUnit, setTargetUnit] = useState('CFT')
  const [targetValue, setTargetValue] = useState('')
  const [formulaOpen, setFormulaOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const tabRef = useRef(null)
  const resultRef = useRef(null)

  const activeRows = rows[tab]

  useEffect(() => {
    if (tabRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(tabRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' })
    }
  }, [tab])

  useEffect(() => {
    if (resultRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(resultRef.current, { y: 5, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.18, ease: 'power1.out' })
    }
  }, [activeRows, wastage, gst, transport, density, logMethod, targetValue, targetUnit, tab])

  const formatMoney = (value) => `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  const calculations = useMemo(() => {
    let cmt = 0
    let sqM = 0
    let pieceCount = 0
    let amount = 0

    for (const row of activeRows) {
      const qty = Number.isInteger(Number(row.qty)) && Number(row.qty) > 0 ? Number(row.qty) : 0
      const rate = Math.max(0, Number(row.rate) || 0)
      let netVolume = 0
      let netArea = 0
      let rowPieces = qty

      if (tab === 'sawn') {
        const l = (Number(row.length) || 0) * UNIT_METRES[row.lengthUnit]
        const w = (Number(row.width) || 0) * UNIT_METRES[row.widthUnit]
        const t = (Number(row.thickness) || 0) * UNIT_METRES[row.thicknessUnit]
        netVolume = l * w * t * qty
      } else if (tab === 'log') {
        const g = (Number(row.girth) || 0) * UNIT_METRES[row.girthUnit]
        const l = (Number(row.length) || 0) * UNIT_METRES[row.lengthUnit]
        netVolume = logMethod === 'Hoppus'
          ? ((g / 4) ** 2) * l * qty
          : (g ** 2) * l / (4 * Math.PI) * qty
      } else if (tab === 'sheet') {
        const l = (Number(row.length) || 0) * UNIT_METRES[row.lengthUnit]
        const w = (Number(row.width) || 0) * UNIT_METRES[row.widthUnit]
        netArea = l * w * qty
        sqM += netArea
      } else if (tab === 'reverse') {
        const l = (Number(row.length) || 0) * UNIT_METRES[row.lengthUnit]
        const w = (Number(row.width) || 0) * UNIT_METRES[row.widthUnit]
        const t = (Number(row.thickness) || 0) * UNIT_METRES[row.thicknessUnit]
        netVolume = l * w * t
        pieceCount = netVolume > 0
          ? Math.ceil(((Number(targetValue) || 0) * (targetUnit === 'CFT' ? 1 / 35.3147 : 1)) / netVolume)
          : 0
      }

      cmt += netVolume
      const wasteFactor = 1 + (Math.max(0, Number(wastage) || 0) / 100)

      if (tab === 'sheet') {
        const billableArea = netArea * wasteFactor
        if (row.rateBasis === 'sq ft') amount += billableArea * 10.7639 * rate
        else if (row.rateBasis === 'sq m') amount += billableArea * rate
        else if (row.rateBasis === 'piece') amount += rowPieces * wasteFactor * rate
        else amount += billableArea * 10.7639 * rate
      } else if (tab === 'reverse') {
        const billablePieces = pieceCount * wasteFactor
        amount += row.rateBasis === 'piece' ? billablePieces * rate : netVolume * pieceCount * wasteFactor * rate
      } else {
        const billableVolume = netVolume * wasteFactor
        if (row.rateBasis === 'CMT') amount += billableVolume * rate
        else if (row.rateBasis === 'sq ft') amount += netVolume * 10.7639 * rate
        else if (row.rateBasis === 'sq m') amount += (netVolume / 35.3147 * 10.7639) * rate
        else if (row.rateBasis === 'piece') amount += qty * wasteFactor * rate
        else amount += billableVolume * 35.3147 * rate
      }
    }

    const gstAmount = amount * (Math.max(0, Number(gst) || 0) / 100)
    const transportAmount = Math.max(0, Number(transport) || 0)
    const total = amount + gstAmount + transportAmount
    const cft = cmt * 35.3147
    const sqFt = sqM * 10.7639
    const weight = cmt * Math.max(0, Number(density) || 0)

    return { cmt, cft, sqM, sqFt, pieceCount, amount: total, weight }
  }, [activeRows, tab, wastage, gst, transport, density, logMethod, targetValue, targetUnit])

  const updateRow = (id, field, value) => {
    setRows((current) => ({
      ...current,
      [tab]: current[tab].map((row) => row.id === id ? { ...row, [field]: value } : row),
    }))
  }

  const addRow = () => {
    setRows((current) => ({ ...current, [tab]: [...current[tab], createRow(tab, current[tab].length + 1)] }))
  }

  const duplicateRow = (row) => {
    setRows((current) => ({
      ...current,
      [tab]: [...current[tab], { ...row, id: `${tab}-${Date.now()}-${Math.random()}`, name: `${row.name} copy` }],
    }))
  }

  const deleteRow = (id) => {
    setRows((current) => ({
      ...current,
      [tab]: current[tab].length === 1
        ? [createRow(tab)]
        : current[tab].filter((row) => row.id !== id),
    }))
  }

  const resetCalculator = () => {
    setRows({ sawn: [createRow('sawn')], log: [createRow('log')], sheet: [createRow('sheet')], reverse: [createRow('reverse')] })
    setWoodType('Teak')
    setWastage('')
    setGst('')
    setTransport('')
    setDensity('')
    setTargetValue('')
    setFormulaOpen(false)
    setResetOpen(false)
    toast('Calculator reset')
  }

  const summaryText = `${tab === 'log' ? `${logMethod} log ` : ''}CFT: ${calculations.cft.toFixed(3)}, CMT: ${calculations.cmt.toFixed(3)}, sq ft: ${calculations.sqFt.toFixed(2)}, sq m: ${calculations.sqM.toFixed(2)}, Weight: ${calculations.weight.toFixed(2)} kg, Total: ${formatMoney(calculations.amount)}`

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      toast('Calculation copied')
    } catch {
      toast('Could not copy calculation', 'error')
    }
  }

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`WoodMart calculator\n${summaryText}`)}`, '_blank', 'noopener,noreferrer')
  }

  const downloadPdf = () => {
    const pdf = new jsPDF()
    pdf.setFontSize(18)
    pdf.text('WoodMart Calculation', 20, 20)
    pdf.setFontSize(11)
    summaryText.split(', ').forEach((line, index) => pdf.text(line, 20, 35 + index * 8))
    pdf.save('woodmart-calculation.pdf')
    toast('Calculation PDF downloaded')
  }

  const saveHistory = () => {
    const history = JSON.parse(localStorage.getItem('woodmart-calculator-history') || '[]')
    history.unshift({ id: Date.now(), tab, summary: summaryText, createdAt: new Date().toISOString() })
    localStorage.setItem('woodmart-calculator-history', JSON.stringify(history.slice(0, 20)))
    toast('Calculation saved to history')
  }

  const sendEnquiryNow = () => {
    sendEnquiry({
      product: woodType,
      quantity: tab === 'reverse' ? `${calculations.pieceCount} pieces` : `${calculations.cmt.toFixed(3)} CMT`,
      location: 'Mumbai',
      status: 'Sent',
      supplierStatus: { 'Calculator enquiry': 'Pending supplier response' },
      details: summaryText,
    })
    toast('Calculator details added to enquiry')
    navigate('/buyer/enquiries')
  }

  const dimensionError = (value) => {
    if (value === '') return ''
    const number = Number(value)
    if (!Number.isFinite(number) || number <= 0) return 'Enter a value greater than zero'
    return ''
  }

  const quantityError = (value) => {
    const number = Number(value)
    if (!Number.isInteger(number) || number < 1) return 'Use a whole number'
    return ''
  }

  const formula = tab === 'sheet'
    ? 'Sheet area (sq m) = Length x Width x Quantity'
    : tab === 'log'
      ? logMethod === 'Hoppus'
        ? 'Log Hoppus (CMT) = (Girth / 4)^2 x Length x Quantity'
        : 'Log True Cylinder (CMT) = Girth^2 x Length / (4 x PI) x Quantity'
      : tab === 'reverse'
        ? 'Pieces needed = Target volume / (Length x Width x Thickness), rounded up'
        : 'Sawn volume (CMT) = Length x Width x Thickness x Quantity'

  return (
    <div className="phone-page calculator-page">
      <Header title="Wood calculator" subtitle="Precision volume and cost estimates" back />
      <main className="calculator-content">
        <div className="calculator-tabs" role="tablist" aria-label="Calculator type">
          {[
            ['sawn', 'Sawn'],
            ['log', 'Log'],
            ['sheet', 'Sheet'],
            ['reverse', 'Reverse'],
          ].map(([value, label]) => (
            <button key={value} type="button" role="tab" aria-selected={tab === value} className={tab === value ? 'active' : ''} onClick={() => setTab(value)}>
              {label}
            </button>
          ))}
        </div>

        <section className="calculator-options" ref={tabRef}>
          <div className="calculator-options-heading">
            <div>
              <strong>{tab === 'log' ? 'Log calculator' : tab === 'sheet' ? 'Sheet calculator' : tab === 'reverse' ? 'Reverse calculator' : 'Sawn timber calculator'}</strong>
              <span>Dimensions, charges and live estimate</span>
            </div>
            <button type="button" onClick={() => setResetOpen(true)}><RefreshCw size={15} /> Reset</button>
          </div>
          <div className="calculator-options-grid">
            <label>
              <span>Wood type</span>
              <Select value={woodType} onChange={(event) => setWoodType(event.target.value)}>
                <option>Teak</option>
                <option>Sal</option>
                <option>Rosewood</option>
                <option>Pine</option>
                <option>Plywood</option>
              </Select>
            </label>
            {tab === 'log' && (
              <label>
                <span>Log method</span>
                <Select value={logMethod} onChange={(event) => setLogMethod(event.target.value)}>
                  <option>True Cylinder</option>
                  <option>Hoppus</option>
                </Select>
              </label>
            )}
            {tab !== 'reverse' && (
              <label>
                <span>Wastage (%)</span>
                <input type="number" inputMode="decimal" min="0" value={wastage} onChange={(event) => setWastage(event.target.value)} placeholder="0" />
              </label>
            )}
          </div>

          {tab === 'reverse' && (
            <div className="reverse-target">
              <label>
                <span>Target volume</span>
                <input type="number" inputMode="decimal" min="0" value={targetValue} onChange={(event) => setTargetValue(event.target.value)} placeholder="Enter target" />
              </label>
              <label>
                <span>Unit</span>
                <Select value={targetUnit} onChange={(event) => setTargetUnit(event.target.value)}>
                  <option>CFT</option>
                  <option>CMT</option>
                </Select>
              </label>
              <div className="reverse-result">
                <span>Pieces needed</span>
                <strong>{calculations.pieceCount || 0}</strong>
              </div>
            </div>
          )}

          <div className="calculator-charges">
            <label><span>GST (%)</span><input type="number" inputMode="decimal" min="0" value={gst} onChange={(event) => setGst(event.target.value)} placeholder="0" /></label>
            <label><span>Transport charge</span><input type="number" inputMode="decimal" min="0" value={transport} onChange={(event) => setTransport(event.target.value)} placeholder="₹0" /></label>
            <label><span>Density kg/m³</span><input type="number" inputMode="decimal" min="0" value={density} onChange={(event) => setDensity(event.target.value)} placeholder="Optional" /></label>
          </div>
        </section>

        <section className="calculator-rows-card">
          <div className="calculator-rows-heading">
            <div><h2>{tab === 'log' ? 'Log entries' : tab === 'sheet' ? 'Sheet entries' : tab === 'reverse' ? 'Piece size' : 'Part entries'}</h2><span>{activeRows.length} {activeRows.length === 1 ? 'row' : 'rows'}</span></div>
            <button type="button" onClick={addRow}><Plus size={16} /> Add row</button>
          </div>

          <div className="calculator-row-list">
            {activeRows.map((row, index) => (
              <article className="calculator-row" key={row.id}>
                <div className="calculator-row-heading">
                  <input value={row.name} onChange={(event) => updateRow(row.id, 'name', event.target.value)} aria-label="Row name" />
                  <div>
                    <button type="button" onClick={() => duplicateRow(row)} aria-label={`Duplicate ${row.name}`}><Copy size={14} /></button>
                    <button type="button" onClick={() => deleteRow(row.id)} aria-label={`Delete ${row.name}`}><Trash2 size={14} /></button>
                  </div>
                </div>

                {tab === 'log' ? (
                  <div className="dimension-grid log-dimension-grid">
                    <DimensionField label="Girth" row={row} field="girth" unitField="girthUnit" updateRow={updateRow} />
                    <DimensionField label="Length" row={row} field="length" unitField="lengthUnit" updateRow={updateRow} />
                  </div>
                ) : tab === 'sheet' ? (
                  <div className="dimension-grid">
                    <DimensionField label="Length" row={row} field="length" unitField="lengthUnit" updateRow={updateRow} />
                    <DimensionField label="Width" row={row} field="width" unitField="widthUnit" updateRow={updateRow} />
                  </div>
                ) : (
                  <div className="dimension-grid">
                    <DimensionField label="Length" row={row} field="length" unitField="lengthUnit" updateRow={updateRow} />
                    <DimensionField label="Width" row={row} field="width" unitField="widthUnit" updateRow={updateRow} />
                    <DimensionField label="Thickness" row={row} field="thickness" unitField="thicknessUnit" updateRow={updateRow} />
                  </div>
                )}

                {tab !== 'reverse' && (
                  <div className="row-bottom-grid">
                    <label className="quantity-field">
                      <span>Quantity</span>
                      <div>
                        <button type="button" onClick={() => updateRow(row.id, 'qty', Math.max(1, (Number(row.qty) || 1) - 1))}><Minus size={14} /></button>
                        <input type="number" inputMode="numeric" min="1" step="1" value={row.qty} onChange={(event) => updateRow(row.id, 'qty', event.target.value)} />
                        <button type="button" onClick={() => updateRow(row.id, 'qty', (Number(row.qty) || 0) + 1)}><Plus size={14} /></button>
                      </div>
                      {quantityError(row.qty) && <small className="field-error">{quantityError(row.qty)}</small>}
                    </label>

                    <label className="rate-field">
                      <span>Rate</span>
                      <div>
                        <b>₹</b>
                        <input type="number" inputMode="decimal" min="0" value={row.rate} onChange={(event) => updateRow(row.id, 'rate', event.target.value)} placeholder="0" />
                      </div>
                    </label>
                    <label className="basis-field">
                      <span>Rate basis</span>
                      <Select value={row.rateBasis} onChange={(event) => updateRow(row.id, 'rateBasis', event.target.value)}>
                        {tab === 'sheet'
                          ? <><option value="sq m">Per sq m</option><option value="sq ft">Per sq ft</option><option value="piece">Per piece</option></>
                          : <><option value="CFT">Per CFT</option><option value="CMT">Per CMT</option><option value="sq ft">Per sq ft</option><option value="sq m">Per sq m</option><option value="piece">Per piece</option></>}
                      </Select>
                    </label>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <button className="formula-toggle" type="button" onClick={() => setFormulaOpen((open) => !open)}>
          <span>View formula</span>
          <ChevronDown size={17} className={formulaOpen ? 'open' : ''} />
        </button>
        {formulaOpen && <div className="formula-box"><strong>{tab === 'log' ? `${logMethod} log formula` : 'Calculation formula'}</strong><p>{formula}</p><p>CFT = CMT x 35.3147 · sq ft = sq m x 10.7639</p></div>}
      </main>

      <aside className="calculator-result-card" ref={resultRef}>
        <div className="result-main">
          {tab === 'sheet' ? (
            <>
              <div><span>Area</span><strong>{calculations.sqM.toFixed(2)} m²</strong></div>
              <div><span>Area</span><strong>{calculations.sqFt.toFixed(2)} ft²</strong></div>
            </>
          ) : tab === 'reverse' ? (
            <div><span>Pieces needed</span><strong>{calculations.pieceCount || 0}</strong></div>
          ) : (
            <>
              <div><span>CFT</span><strong>{calculations.cft.toFixed(3)}</strong></div>
              <div><span>CMT</span><strong>{calculations.cmt.toFixed(3)}</strong></div>
            </>
          )}
          <div><span>Weight</span><strong>{calculations.weight.toFixed(2)} kg</strong></div>
          <div className="result-total"><span>Total</span><strong>{formatMoney(calculations.amount)}</strong></div>
        </div>
        {tab === 'log' && <div className="log-result-method">{logMethod} method</div>}
        <div className="calculator-actions">
          <button type="button" onClick={copySummary}><Copy size={15} /> Copy</button>
          <button type="button" onClick={shareWhatsApp}><Share2 size={15} /> WhatsApp</button>
          <button type="button" onClick={downloadPdf}><Download size={15} /> PDF</button>
          <button type="button" onClick={saveHistory}><History size={15} /> Save</button>
          <button type="button" className="enquiry-action" onClick={sendEnquiryNow}><MessageCircle size={15} /> Enquiry</button>
        </div>
      </aside>

      {resetOpen && (
        <div className="calculator-reset-overlay" role="presentation">
          <div className="calculator-reset-dialog" role="dialog" aria-modal="true" aria-labelledby="reset-title">
            <h3 id="reset-title">Reset calculator?</h3>
            <p>This clears all dimensions, charges and results.</p>
            <div>
              <button type="button" onClick={() => setResetOpen(false)}>Cancel</button>
              <button type="button" onClick={resetCalculator}>Reset</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function DimensionField({ label, row, field, unitField, updateRow }) {
  const error = dimensionError(row[field])
  return (
    <label className="dimension-field">
      <span>{label}</span>
      <div>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={row[field]}
          onChange={(event) => updateRow(row.id, field, event.target.value)}
          placeholder="0"
        />
        <Select value={row[unitField]} onChange={(event) => updateRow(row.id, unitField, event.target.value)} aria-label={`${label} unit`}>
          {Object.keys(UNIT_METRES).map((unit) => <option key={unit} value={unit}>{unit}</option>)}
        </Select>
      </div>
      {error && <small className="field-error">{error}</small>}
    </label>
  )
}

function dimensionError(value) {
  if (value === '') return ''
  const number = Number(value)
  if (!Number.isFinite(number) || number <= 0) return 'Must be greater than zero'
  return ''
}
