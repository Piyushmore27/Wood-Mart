import { useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import Header from '../../components/layout/Header'
import { serviceProviders } from '../../data/mockData'

export default function ServiceDetail() {
  const navigate = useNavigate()
  const { providerId } = useParams()
  const provider = serviceProviders.find((item) => item.id === providerId) || serviceProviders[0]
  const isTransport = provider.categoryId === 'transport-logistics'

  return (
    <div className="phone-page service-detail-page">
      <Header title="Provider details" back />
      <main className="service-detail-content">
        <div className="service-photo-gallery">
          {provider.images.map((image, index) => (
            <div key={image} style={{ backgroundImage: `linear-gradient(135deg, rgba(39,35,31,.08), rgba(39,35,31,.38)), url("${image}")` }} className={index === 0 ? 'featured' : ''} />
          ))}
        </div>

        <section className="service-detail-card">
          <div className="service-detail-heading">
            <div>
              <h1>{provider.name}</h1>
              <p><MapPin size={14} /> {provider.location}</p>
            </div>
            {provider.verified && <span><CheckCircle2 size={14} /> Verified</span>}
          </div>

          <div className="service-detail-meta">
            <div><b><Star size={14} fill="currentColor" /> {provider.rating}</b><span>{provider.reviews} reviews</span></div>
            <div><b>₹{provider.rate.toLocaleString('en-IN')}</b><span>{provider.rateUnit}</span></div>
            <div><b className={provider.available ? 'green' : 'brown'}>{provider.available ? 'Available' : 'Busy'}</b><span>Current status</span></div>
          </div>

          <div className="service-detail-section">
            <h2>About this service</h2>
            <p>{provider.description}</p>
          </div>

          <div className="service-detail-section">
            <h2>Service area</h2>
            <p>{provider.serviceArea}</p>
          </div>

          {isTransport && (
            <div className="service-enquiry-note">Transport enquiries are handled directly. No booking or payment is taken on this app.</div>
          )}
        </section>

        <div className="service-detail-actions">
          <button type="button" className="service-contact" onClick={() => navigate('/chat')}><Phone size={18} /> Contact</button>
          <button type="button" className="service-enquiry" onClick={() => navigate(`/buyer/services/enquiry/${provider.id}`)}><MessageCircle size={18} /> Send Enquiry</button>
        </div>
      </main>
    </div>
  )
}
