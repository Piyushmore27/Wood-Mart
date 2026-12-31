import { useLocation } from 'react-router-dom'
import { useState } from 'react'
import { CalendarDays, IndianRupee, MapPin, Package, Send } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import Select from '../../components/ui/Select'

export default function SellerQuotations() {
  const location = useLocation()
  const lead = location.state?.lead
  const { sendQuotation, quotations, toast } = useStore()
  const [form,setForm]=useState({ amount:1770, delivery:'4-6 days', quantity:lead?.quantity||'50 cu ft', terms:'Payment: 50% advance, balance on delivery.' })
  const quantityNumber = parseFloat(form.quantity) || 0
  const estimatedTotal = Number(form.amount) * quantityNumber
  const submit=(e)=>{
    e.preventDefault()
    sendQuotation({
      supplier:'Arjun Timbers',
      buyer:'Rahul Mehta',
      product:lead?.product||'Teak Wood Planks',
      amount:Number(form.amount),
      unit:'cu ft',
      quantity:form.quantity,
      delivery:form.delivery,
      status:'Sent',
    })
    toast('Quotation sent to buyer')
  }
  return (
    <div className="phone-page seller-quotation-page">
      <Header title="Create quotation" subtitle="Send a price to the buyer" back />
      <main className="page-content seller-quotation-content">
        <section className="quotation-enquiry-card">
          <div className="quotation-enquiry-label"><span>FOR ENQUIRY</span><em>Buyer requested</em></div>
          <div className="quotation-product-row">
            <i><Package size={21} /></i>
            <div><span>{lead?.location||'Mumbai'}</span><strong>{lead?.product||'Teak Wood Planks'}</strong></div>
          </div>
          <div className="quotation-enquiry-meta">
            <div><span>Buyer</span><strong>Rahul Mehta</strong></div>
            <div><span>Requested quantity</span><strong>{lead?.quantity||form.quantity}</strong></div>
          </div>
        </section>

        <form onSubmit={submit} className="quotation-form">
          <div className="quotation-form-heading"><h2>Quotation details</h2><span>All values in INR</span></div>
          <div className="quotation-fields">
            <label>
              <span><IndianRupee size={14} /> Price per unit</span>
              <input type="number" min="0" value={form.amount} onChange={(e)=>setForm({...form,amount:e.target.value})} />
            </label>
            <label>
              <span><Package size={14} /> Quantity</span>
              <input value={form.quantity} onChange={(e)=>setForm({...form,quantity:e.target.value})} />
            </label>
          </div>
          <label className="quotation-full-field">
            <span><CalendarDays size={14} /> Delivery estimate</span>
            <Select value={form.delivery} onChange={(e)=>setForm({...form,delivery:e.target.value})}>
              <option>2-4 days</option>
              <option>4-6 days</option>
              <option>6-8 days</option>
            </Select>
          </label>
          <label className="quotation-full-field">
            <span>Payment and delivery terms</span>
            <textarea value={form.terms} onChange={(e)=>setForm({...form,terms:e.target.value})} />
          </label>
          <div className="quotation-total">
            <div><span>Estimated total</span><small>{quantityNumber} units x ₹{Number(form.amount).toLocaleString('en-IN')}</small></div>
            <strong>₹{estimatedTotal.toLocaleString('en-IN')}</strong>
          </div>
          <button type="submit" className="quotation-submit"><Send size={17} /> Send quotation</button>
        </form>

        <section className="quotation-history">
          <div className="quotation-history-heading"><div><span>HISTORY</span><h2>Sent quotations</h2></div><em>{quotations.length}</em></div>
          {quotations.length ? quotations.map((q)=>(
            <article className="quotation-history-row" key={q.id}>
              <i><Package size={16} /></i>
              <div><strong>{q.product}</strong><span>{q.id}</span></div>
              <b>{q.status}</b>
            </article>
          )) : <div className="quotation-history-empty"><p>No quotations sent yet.</p></div>}
        </section>
      </main>
    </div>
  )
}
