import { useNavigate } from 'react-router-dom'
import { Calculator, MessageSquareText, PackageCheck, ShoppingBag, Users } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function BuyerHome() {
  const navigate = useNavigate()
  const { user, enquiries, role } = useStore()
  const actions = [
    { label: 'Find suppliers', icon: Users, to: '/buyer/suppliers', tone: 'green' },
    { label: 'My enquiries', icon: MessageSquareText, to: '/buyer/enquiries', tone: 'amber' },
    { label: 'Compare quotes', icon: ShoppingBag, to: '/buyer/quotations', tone: 'blue' },
    { label: 'Wood calculator', icon: Calculator, to: '/buyer/calculator', tone: 'brown' },
  ]
  return (
    <div className="phone-page">
      <Header title={`Hi, ${user?.name?.split(' ')[0] || 'Guest'}`} subtitle="Mumbai, Maharashtra" />
      <div className="page-content">
        <div className="buyer-hero">
          <div><span>MARKET INSIGHT</span><h2>Teak demand is up 12%</h2><p>Fresh quotations from 18 verified suppliers.</p></div>
          <PackageCheck size={42} />
        </div>
        <section>
          <div className="section-heading"><div><span>QUICK ACTIONS</span><h2>Manage procurement</h2></div></div>
          <div className="action-grid">{actions.map(({label,icon:Icon,to,tone}) => <button key={to} onClick={() => navigate(to)}><i className={`tone-${tone}`}><Icon /></i><strong>{label}</strong></button>)}</div>
        </section>
        <section>
          <div className="section-heading"><div><span>ACTIVITY</span><h2>Recent enquiries</h2></div><button onClick={() => navigate('/buyer/enquiries')}>See all</button></div>
          {enquiries.length ? enquiries.slice(0,3).map((e) => <div className="activity-row" key={e.id}><div className="activity-icon">EN</div><div><strong>{e.product}</strong><p>{e.quantity} Ã‚Â· {e.status}</p></div><b>{e.id}</b></div>) :
            <div className="empty-state compact"><h3>No enquiries yet</h3><p>Browse products and send your first enquiry.</p><button className="btn btn-primary" onClick={() => navigate('/buyer/search')}>Browse products</button></div>}
        </section>
      </div>
    </div>
  )
}
