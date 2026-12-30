import { useNavigate } from 'react-router-dom'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function Enquiries() {
  const navigate = useNavigate()
  const { enquiries } = useStore()
  return (
    <div className="phone-page"><Header title="My enquiries" back /><div className="page-content">
      {enquiries.length ? enquiries.map((e) => <article className="enquiry-card" key={e.id}>
        <div className="card-top"><span>{e.id}</span><em>{e.status}</em></div>
        {e.type === 'Service' && <div className="enquiry-type-tag">Service</div>}
        <h3>{e.product}</h3>
        <p>{e.quantity} · {e.location}</p>
        {e.preferredDate && <p>Preferred date: {e.preferredDate}</p>}
        {e.workDetails && <p className="enquiry-work-details">{e.workDetails}</p>}
        <div className="supplier-statuses">{Object.entries(e.supplierStatus || {}).map(([name,status]) => <div key={name}><span>{name}</span><b>{status}</b></div>)}</div>
        <button className="btn btn-secondary full" onClick={() => navigate('/buyer/quotations')}>View quotations</button>
      </article>) :
        <div className="empty-state"><div className="empty-icon">EN</div><h3>No enquiries sent</h3><p>Send an enquiry to receive quotes from suppliers.</p><button className="btn btn-primary" onClick={() => navigate('/buyer/search')}>Find products</button></div>}
    </div></div>
  )
}
