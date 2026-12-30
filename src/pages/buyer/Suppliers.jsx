import { useNavigate } from 'react-router-dom'
import { Clock3, MapPin, MessageCircle, PackageCheck, ShieldCheck, Star } from 'lucide-react'
import Header from '../../components/layout/Header'
import { suppliers } from '../../data/mockData'

export default function Suppliers() {
  const navigate = useNavigate()
  return (
    <div className="phone-page suppliers-page">
      <Header title="Verified suppliers" subtitle="Trusted wood partners" back />
      <main className="page-content suppliers-content">
        <div className="suppliers-summary">
          <span>AVAILABLE SUPPLIERS</span>
          <strong>{suppliers.length} verified partners</strong>
        </div>
        <div className="supplier-list">
          {suppliers.map((supplier) => (
            <article className="supplier-card" key={supplier.id}>
              <div className="supplier-card-header">
                <div className="supplier-avatar" aria-hidden="true">
                  {supplier.name
                    .split(' ')
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join('')}
                </div>
                <div className="supplier-main">
                  <div className="supplier-name-row">
                    <h3>{supplier.name}</h3>
                    {supplier.verified && (
                      <span className="supplier-verified" aria-label="Verified supplier">
                        <ShieldCheck size={14} fill="currentColor" />
                      </span>
                    )}
                  </div>
                  <p>{supplier.category}</p>
                </div>
                <button
                  className="supplier-chat"
                  type="button"
                  onClick={() => navigate('/chat')}
                  aria-label={`Chat with ${supplier.name}`}
                >
                  <MessageCircle size={17} />
                </button>
              </div>

              <div className="supplier-details">
                <div className="supplier-location">
                  <MapPin size={14} />
                  <span>{supplier.location}</span>
                </div>

                <div className="supplier-metrics">
                  <div>
                    <b>{supplier.orders.toLocaleString('en-IN')}</b>
                    <span><PackageCheck size={12} /> Orders</span>
                  </div>
                  <div>
                    <b>{supplier.rating}</b>
                    <span><Star size={12} fill="currentColor" /> Rating</span>
                  </div>
                  <div>
                    <b>{supplier.response}</b>
                    <span><Clock3 size={12} /> Response</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
