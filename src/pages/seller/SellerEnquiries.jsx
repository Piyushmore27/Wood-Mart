import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function SellerEnquiries() {
  const navigate = useNavigate()
  const { enquiries, sendQuotation } = useStore()
  const leads = enquiries.length ? enquiries : [{id:'ENQ-DEMO-101',product:'Teak Wood Planks',quantity:'50 cu ft',location:'Mumbai',status:'Sent'}]
  const quote = (lead) => navigate('/seller/quotations', { state: { lead } })
  return (
    <div className="phone-page"><Header title="Buyer enquiries" back /><div className="page-content"><div className="filter-tabs"><button className="active">All</button><button>New</button><button>Quoted</button></div>{leads.map((lead)=><article className="seller-lead" key={lead.id}><div className="card-top"><span>{lead.id}</span><em>{lead.status}</em></div><h3>{lead.product}</h3><p>{lead.quantity} required Ã‚Â· {lead.location}</p><div className="lead-meta"><div><span>Buyer</span><strong>Rahul Mehta</strong></div><div><span>Response</span><strong>Within 2 hr</strong></div></div><div className="lead-actions"><button className="btn btn-secondary" onClick={()=>navigate('/chat')}>Chat</button><button className="btn btn-primary" onClick={()=>quote(lead)}>Send quotation</button></div></article>)}</div></div>
  )
}
