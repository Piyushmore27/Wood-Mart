import { useLocation } from 'react-router-dom'
import { useState } from 'react'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import { useStore } from '../../store/useStore'

export default function SellerQuotations() {
  const location = useLocation()
  const lead = location.state?.lead
  const { sendQuotation, quotations, toast } = useStore()
  const [form,setForm]=useState({ amount:1770, delivery:'4Ã¢â‚¬â€œ6 days', quantity:lead?.quantity||'50 cu ft', terms:'Payment: 50% advance, balance on delivery.' })
  const submit=(e)=>{e.preventDefault();sendQuotation({supplier:'Arjun Timbers',buyer:'Rahul Mehta',product:lead?.product||'Teak Wood Planks',amount:Number(form.amount),unit:'cu ft',quantity:form.quantity,delivery:form.delivery,status:'Sent'});toast('Quotation sent to buyer')}
  return (
    <div className="phone-page"><Header title="Quotation builder" back /><div className="page-content"><form onSubmit={submit} className="quote-builder"><div className="quote-enquiry"><span>FOR ENQUIRY</span><h3>{lead?.product||'Teak Wood Planks'}</h3><p>{lead?.quantity||'50 cu ft'} Ã‚Â· {lead?.location||'Mumbai'}</p></div><Field label="Price per unit"><input type="number" value={form.amount} onChange={(e)=>setForm({...form,amount:e.target.value})}/></Field><Field label="Quantity"><input value={form.quantity} onChange={(e)=>setForm({...form,quantity:e.target.value})}/></Field><Field label="Delivery estimate"><select value={form.delivery} onChange={(e)=>setForm({...form,delivery:e.target.value})}><option>2Ã¢â‚¬â€œ4 days</option><option>4Ã¢â‚¬â€œ6 days</option><option>6Ã¢â‚¬â€œ8 days</option></select></Field><Field label="Payment and delivery terms"><textarea value={form.terms} onChange={(e)=>setForm({...form,terms:e.target.value})}/></Field><div className="quote-total"><span>Estimated total</span><strong>Ã¢â€šÂ¹{(Number(form.amount)*(parseFloat(form.quantity)||0)).toLocaleString('en-IN')}</strong></div><Button type="submit" className="full">Send quotation</Button></form><section><div className="section-heading"><div><span>HISTORY</span><h2>Sent quotations</h2></div></div>{quotations.map((q)=><div className="history-row" key={q.id}><div><strong>{q.product}</strong><p>{q.id}</p></div><b>{q.status}</b></div>)}</section></div></div>
  )
}
