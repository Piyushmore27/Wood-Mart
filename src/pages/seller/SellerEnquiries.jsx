import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, MessageCircle, MapPin, Package, Send } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function SellerEnquiries() {
  const navigate = useNavigate()
  const { enquiries, sendQuotation } = useStore()
  const [activeFilter, setActiveFilter] = useState('All')
  const leads = enquiries.length ? enquiries : [{id:'ENQ-DEMO-101',product:'Teak Wood Planks',quantity:'50 cu ft',location:'Mumbai',status:'Sent'}]
  const filteredLeads = useMemo(() => {
    if (activeFilter === 'New') return leads.filter((lead) => lead.status !== 'Quoted')
    if (activeFilter === 'Quoted') return leads.filter((lead) => lead.status === 'Quoted')
    return leads
  }, [activeFilter, leads])
  const quote = (lead) => navigate('/seller/quotations', { state: { lead } })
  return (
    <div className="phone-page seller-enquiries-page">
      <Header title="Buyer enquiries" subtitle={`${leads.length} enquiries received`} back />
      <main className="page-content seller-enquiries-content">
        <section className="seller-enquiry-summary">
          <article><i><ClipboardList size={16} /></i><div><span>Total enquiries</span><strong>{leads.length}</strong></div></article>
          <article><i><Package size={16} /></i><div><span>Products</span><strong>{new Set(leads.map((lead) => lead.product)).size}</strong></div></article>
          <article><i><Send size={16} /></i><div><span>Quoted</span><strong>{leads.filter((lead) => lead.status === 'Quoted').length}</strong></div></article>
        </section>

        <div className="seller-enquiry-tabs" role="tablist" aria-label="Enquiry filters">
          {['All', 'New', 'Quoted'].map((filter) => (
            <button type="button" role="tab" aria-selected={activeFilter === filter} key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>
              {filter}<span>{filter === 'All' ? leads.length : filter === 'New' ? leads.filter((lead) => lead.status !== 'Quoted').length : leads.filter((lead) => lead.status === 'Quoted').length}</span>
            </button>
          ))}
        </div>

        <section className="seller-enquiry-list">
          {filteredLeads.length ? filteredLeads.map((lead) => (
            <article className="seller-lead" key={lead.id}>
              <div className="seller-lead-header">
                <div><span>ENQUIRY</span><strong>{lead.id}</strong></div>
                <em className={lead.status === 'Quoted' ? 'quoted' : ''}>{lead.status === 'Quoted' ? 'Quoted' : 'New'}</em>
              </div>
              <div className="seller-lead-product">
                <i><Package size={20} /></i>
                <div><span>Requested product</span><h3>{lead.product}</h3></div>
              </div>
              <div className="seller-lead-details">
                <div><i><Package size={15} /></i><span><small>Quantity</small><strong>{lead.quantity}</strong></span></div>
                <div><i><MapPin size={15} /></i><span><small>Delivery</small><strong>{lead.location}</strong></span></div>
              </div>
              <div className="seller-lead-meta">
                <div><span>Buyer</span><strong>Rahul Mehta</strong></div>
                <div><span>Response target</span><strong>Within 2 hr</strong></div>
              </div>
              <div className="seller-lead-actions">
                <button type="button" className="seller-lead-chat" onClick={() => navigate('/chat')}><MessageCircle size={17} /> Chat</button>
                <button type="button" className="seller-lead-quote" onClick={() => quote(lead)}><Send size={17} /> Send quotation</button>
              </div>
            </article>
          )) : (
            <div className="empty-state seller-enquiry-empty">
              <div className="empty-icon"><ClipboardList /></div>
              <h3>No {activeFilter.toLowerCase()} enquiries</h3>
              <p>Buyer product enquiries will appear here.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
