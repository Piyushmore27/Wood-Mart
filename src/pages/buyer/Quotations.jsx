import { useState } from 'react'
import { jsPDF } from 'jspdf'
import { Check, Download, MessageCircle, RefreshCw, ShieldCheck, Truck, Layers3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function Quotations() {
  const navigate = useNavigate()
  const { quotations, updateQuotation, createOrder, toast } = useStore()
  const [active, setActive] = useState(0)
  const demo = quotations.length ? quotations : [
    { id: 'QT-1042', supplier: 'Greenleaf Timbers', product: 'Teak Wood Planks', amount: 1770, unit: 'cu ft', quantity: '50 cu ft', delivery: '6 days', status: 'Sent', revision: 1 },
    { id: 'QT-1043', supplier: 'Shree Plywood Hub', product: 'Teak Wood Planks', amount: 1825, unit: 'cu ft', quantity: '50 cu ft', delivery: '8 days', status: 'Sent', revision: 1 },
  ]
  const quote = demo[active]
  const downloadPdf = () => {
    const pdf = new jsPDF()
    pdf.setFontSize(18); pdf.text('WoodMart Quotation', 20, 20)
    pdf.setFontSize(11)
    pdf.text(`Quote: ${quote.id}`, 20, 35)
    pdf.text(`Supplier: ${quote.supplier}`, 20, 45)
    pdf.text(`Product: ${quote.product}`, 20, 55)
    pdf.text(`Amount: Rs. ${quote.amount} / ${quote.unit}`, 20, 65)
    pdf.text(`Status: ${quote.status}`, 20, 75)
    pdf.save(`${quote.id}.pdf`)
    toast('Quotation PDF downloaded')
  }
  const accept = () => {
    if (quote.id?.startsWith('QT-104')) {
      createOrder({
        product: quote.product,
        supplier: quote.supplier,
        quantity: quote.quantity,
        amount: quote.amount * (parseFloat(quote.quantity) || 1),
      })
      toast('Demo quotation accepted and order created')
    }
    else {
      updateQuotation(quote.id, { status: 'Accepted' })
      createOrder({
        product: quote.product,
        supplier: quote.supplier,
        quantity: quote.quantity,
        amount: Number(quote.amount) * (parseFloat(quote.quantity) || 1),
      })
    }
  }
  const revise = () => {
    if (!quote.id?.startsWith('QT-104')) updateQuotation(quote.id, { status: 'Revision requested', revision: quote.revision + 1 })
    toast('Revision request sent')
  }
  return (
    <div className="phone-page quotations-page">
      <Header title="Compare quotations" subtitle={`${demo.length} supplier offers`} back />
      <main className="page-content quotations-content">
        <div className="quote-tabs" role="tablist" aria-label="Supplier quotations">
          {demo.map((item, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={active === index}
              key={item.id}
              className={active === index ? 'active' : ''}
              onClick={() => setActive(index)}
            >
              <span>{item.supplier}</span>
              <strong>₹{item.amount.toLocaleString('en-IN')}</strong>
            </button>
          ))}
        </div>

        <article className="quote-card">
          <div className="quote-card-header">
            <div>
              <span className="quote-id">{quote.id}</span>
              <em className="quote-status">{quote.status}</em>
            </div>
            <ShieldCheck size={20} fill="currentColor" />
          </div>

          <div className="quote-product">
            <div className="quote-product-icon"><Layers3 size={19} /></div>
            <div>
              <span>Product</span>
              <h3>{quote.product}</h3>
              <p>{quote.supplier}</p>
            </div>
          </div>

          <div className="quote-price">
            <div>
              <span>Quoted price</span>
              <b>₹{quote.amount.toLocaleString('en-IN')}</b>
            </div>
            <small>/ {quote.unit}</small>
          </div>

          <div className="quote-details">
            <div>
              <span>Quantity</span>
              <strong>{quote.quantity}</strong>
            </div>
            <div>
              <span><Truck size={13} /> Delivery</span>
              <strong>{quote.delivery}</strong>
            </div>
            <div>
              <span>Revision</span>
              <strong>#{quote.revision || 1}</strong>
            </div>
          </div>

          <div className="quote-actions">
            <button type="button" onClick={revise}><RefreshCw size={16} /> Revise</button>
            <button type="button" onClick={downloadPdf}><Download size={16} /> PDF</button>
            <button type="button" className="accept" onClick={accept}><Check size={16} /> Accept</button>
          </div>
        </article>

        <button className="chat-link" type="button" onClick={() => navigate('/chat')}>
          <MessageCircle size={18} /> Discuss with supplier
        </button>
      </main>
    </div>
  )
}
