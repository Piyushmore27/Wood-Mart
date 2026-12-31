import { useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { CheckCircle2, MapPin, MessageCircle, Phone, Star } from 'lucide-react'
import Header from '../../components/layout/Header'
import { serviceProviders } from '../../data/serviceData'
import { useStore } from '../../store/useStore'

export default function ServiceDetail() {
  const navigate = useNavigate()
  const { providerId } = useParams()
  const [searchParams] = useSearchParams()
  const { user, setPendingAction, availabilitySlots, holdServiceSlot, toast } = useStore()
  const provider = serviceProviders.find((item) => item.id === providerId) || serviceProviders[0]
  const isTransport = provider.categoryId === 'transport-logistics'
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || new Date().toISOString().slice(0, 10))
  const [selectedSlot, setSelectedSlot] = useState(searchParams.get('slot') || '')
  const [address, setAddress] = useState('')
  const [details, setDetails] = useState('')

  const dates = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() + index)
    return date.toISOString().slice(0, 10)
  }), [])
  const slots = availabilitySlots.filter((slot) => slot.providerId === provider.id && slot.date === selectedDate)
  const demoSlots = slots.length ? slots : [
    { id: 'demo-available-1', date: selectedDate, start: '10:00', end: '11:00', status: 'Available' },
    { id: 'demo-available-2', date: selectedDate, start: '14:00', end: '15:00', status: 'Available' },
  ]

  const confirmBooking = () => {
    if (!address.trim() || !details.trim()) {
      toast('Enter address and work details', 'error')
      return
    }
    holdServiceSlot(selectedSlot, { providerId: provider.id, providerName: provider.name, date: selectedDate, slotId: selectedSlot, address, details, customer: user?.name || 'Buyer' })
    toast('Slot requested and held')
    setSelectedSlot('')
  }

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

        {!isTransport && (
          <section className="availability-card">
            <h2>Available Slots</h2>
            <div className="date-selector">
              {dates.map((date) => (
                <button key={date} className={selectedDate === date ? 'active' : ''} onClick={() => { setSelectedDate(date); setSelectedSlot('') }}>
                  <span>{new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                  <strong>{new Date(`${date}T00:00:00`).getDate()}</strong>
                </button>
              ))}
            </div>
            <div className="slot-list">
              {demoSlots.map((slot) => (
                <button
                  key={slot.id}
                  disabled={slot.status !== 'Available'}
                  className={selectedSlot === slot.id ? 'active' : ''}
                  onClick={() => setSelectedSlot(slot.id)}
                >
                  {slot.start} - {slot.end}<small>{slot.status}</small>
                </button>
              ))}
            </div>
            {selectedSlot && (
              <div className="booking-form">
                <label><span>Address *</span><input value={address} onChange={(event) => setAddress(event.target.value)} /></label>
                <label><span>Work details *</span><textarea value={details} onChange={(event) => setDetails(event.target.value)} /></label>
                <button className="btn btn-primary full" onClick={() => {
                  if (!user) {
                    setPendingAction({ path: `/buyer/services/provider/${provider.id}?date=${selectedDate}&slot=${selectedSlot}` })
                    navigate('/auth')
                    return
                  }
                  confirmBooking()
                }}>Confirm booking request</button>
              </div>
            )}
          </section>
        )}

        <div className="service-detail-actions">
          <button type="button" className="service-contact" onClick={() => navigate('/chat')}><Phone size={18} /> Contact</button>
          <button type="button" className="service-enquiry" onClick={() => {
            const path = `/buyer/services/enquiry/${provider.id}`
            if (!user) {
              setPendingAction({ path })
              navigate('/auth')
              return
            }
            navigate(path)
          }}><MessageCircle size={18} /> Send Enquiry</button>
        </div>
      </main>
    </div>
  )
}
