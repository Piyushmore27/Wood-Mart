import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, MessageCircle, Phone, Wrench } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

const DEMO_REQUESTS = [
  {
    id: 'REQ-901',
    category: 'Carpenter',
    providerName: 'HomeFix Carpenters',
    title: 'Wardrobe & Door Hinge Repair',
    details: '2 wardrobe doors + main door lock alignment',
    location: 'Indiranagar, Bengaluru',
    date: '2 Jan 2027 · 10:00 AM',
    status: 'Accepted',
    phone: '+919876543101',
  },
  {
    id: 'REQ-902',
    category: 'Bulk Manufacturer',
    providerName: 'Bommasandra Modular Works',
    title: 'Modular Kitchen Shutters (40 units)',
    details: 'Marine ply laminated matte finish shutters',
    location: 'Bommasandra, Bengaluru',
    date: '4 Jan 2027',
    status: 'Accepted',
    phone: '+919876543102',
  },
  {
    id: 'REQ-903',
    category: 'Truck Driver',
    providerName: 'Amit Patil (KA-01-AB-4821)',
    title: '10T Truck Timber Haulage',
    details: 'Peenya Timber Yard → Whitefield Site (4.5T)',
    location: 'Peenya → Whitefield, Bengaluru',
    date: '3 Jan 2027',
    status: 'Pending',
    phone: '+919876547777',
  },
  {
    id: 'REQ-904',
    category: 'Logistics Company',
    providerName: 'Namma Timber Logistics',
    title: 'Bulk Plywood Transport Quote',
    details: '220 sheets BWR 710 plywood delivery',
    location: 'Yelahanka → HSR Layout, Bengaluru',
    date: '5 Jan 2027',
    status: 'Sent',
    phone: '+919876543210',
  },
  {
    id: 'REQ-905',
    category: 'Team Hiring',
    providerName: 'SkillCraft Carpentry Team',
    title: 'Office Interior Woodwork Crew (6 days)',
    details: '4 carpenters for workstation paneling',
    location: 'Koramangala, Bengaluru',
    date: '6 Jan 2027',
    status: 'Rejected',
    phone: '+919876541101',
  },
]

const CATEGORIES = ['All', 'Carpenter', 'Bulk Manufacturer', 'Truck Driver', 'Logistics Company', 'Team Hiring']

export default function Enquiries() {
  const navigate = useNavigate()
  const { enquiries, serviceBookings } = useStore()
  const [filter, setFilter] = useState('All')

  const allRequests = useMemo(() => {
    const liveEnquiries = enquiries.map((e) => ({
      id: e.id,
      category: e.type === 'Service' ? 'Service' : 'Material Enquiry',
      providerName: Object.keys(e.supplierStatus || {})[0] || 'WoodMart Partner',
      title: e.product,
      details: `${e.quantity}${e.workDetails ? ` · ${e.workDetails}` : ''}`,
      location: e.location || 'Bengaluru',
      date: e.preferredDate || 'Recent',
      status: e.status || 'Sent',
      phone: '+919876543210',
    }))

    const liveBookings = serviceBookings.map((b) => ({
      id: b.id,
      category: 'Carpenter',
      providerName: b.providerName || 'Service Provider',
      title: b.details || 'Service Booking Request',
      details: `Slot: ${b.date}`,
      location: b.address || 'Bengaluru',
      date: b.date,
      status: b.status === 'Booked' ? 'Accepted' : b.status || 'Pending',
      phone: '+919876543101',
    }))

    return [...liveBookings, ...liveEnquiries, ...DEMO_REQUESTS]
  }, [enquiries, serviceBookings])

  const filtered = filter === 'All'
    ? allRequests
    : allRequests.filter((item) => item.category === filter)

  return (
    <div className="phone-page logistics-page">
      <Header title="My Requests" subtitle="Track sent requests & contact accepted partners" back />
      <main className="page-content">
        <div className="filter-chips">
          {CATEGORIES.map((cat) => (
            <button key={cat} type="button" className={filter === cat ? 'active' : ''} onClick={() => setFilter(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {filtered.length ? filtered.map((req) => {
          const isAccepted = req.status === 'Accepted'
          const statusClass = req.status.toLowerCase()
          return (
            <section className="logistics-list-card tender-card" key={req.id}>
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">{req.id} · {req.category}</span>
                  <strong>{req.title}</strong>
                </div>
                <span className={`quote-status-badge status-${statusClass}`}>{req.status}</span>
              </div>
              <div className="tender-meta-grid">
                <div><Wrench size={13} /><span>{req.providerName}</span></div>
                <div><MapPin size={13} /><span>{req.location}</span></div>
                <div><CalendarDays size={13} /><span>{req.date}</span></div>
                <div><span>{req.details}</span></div>
              </div>
              {isAccepted ? (
                <div className="logistics-actions">
                  <a href={`tel:${req.phone}`}><Phone size={15} /> Call</a>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate(`/chat?name=${encodeURIComponent(req.providerName)}&phone=${encodeURIComponent(req.phone)}`)}
                  >
                    <MessageCircle size={15} /> Chat
                  </button>
                </div>
              ) : (
                <p style={{ margin: '10px 0 0', fontSize: 10, color: '#858078', fontWeight: 600 }}>
                  Contact options unlock once your request is accepted.
                </p>
              )}
            </section>
          )
        }) : (
          <div className="empty-state">
            <h3>No requests in "{filter}"</h3>
            <p>Send a request to a carpenter, manufacturer, driver, or logistics company.</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/buyer/search')}>Explore services</button>
          </div>
        )}
      </main>
    </div>
  )
}
