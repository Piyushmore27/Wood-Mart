import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Camera, MessageCircle, Phone } from 'lucide-react'
import Header from '../../components/layout/Header'
import Select from '../../components/ui/Select'
import { useStore } from '../../store/useStore'
import { serviceProviders, serviceCategories, timeSlots } from '../../data/serviceData'

export default function ServiceEnquiry() {
  const navigate = useNavigate()
  const { providerId } = useParams()
  const provider = serviceProviders.find((item) => item.id === providerId) || serviceProviders[0]
  const category = serviceCategories.find((item) => item.id === provider.categoryId)
  const isSlotBooking = category?.bookingType === 'slot' || provider.categoryId === 'home-carpenter'
  const { user, setPendingAction, sendEnquiry, toast } = useStore()
  const [form, setForm] = useState({ location: '', address: '', date: '', timeSlot: '', workDetails: '', quantity: '' })
  const [photos, setPhotos] = useState([])
  const [paymentStep, setPaymentStep] = useState(false)
  const [paid, setPaid] = useState(false)

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const requireLogin = () => {
    if (user) return true
    setPendingAction({ path: `/buyer/services/enquiry/${provider.id}` })
    navigate('/auth')
    return false
  }

  const submitEnquiry = (event) => {
    event.preventDefault()
    if (!requireLogin()) return
    sendEnquiry({
      product: provider.name,
      quantity: form.quantity || 'Not specified',
      location: form.location,
      preferredDate: form.date,
      workDetails: form.workDetails,
      photos: photos.length,
      type: 'Service',
      status: 'Sent',
      supplierStatus: { [provider.name]: 'Sent' },
    })
    toast('Service enquiry sent')
    navigate('/buyer/enquiries')
  }

  const continueToPayment = (event) => {
    event.preventDefault()
    if (!requireLogin()) return
    if (!form.address.trim() || !form.date || !form.timeSlot) return
    setPaymentStep(true)
  }

  const confirmBooking = () => {
    if (!requireLogin()) return
    setPaid(true)
    sendEnquiry({
      product: provider.name,
      quantity: '1 slot',
      location: form.address,
      preferredDate: `${form.date} ${form.timeSlot}`,
      workDetails: 'Home carpenter slot booking',
      type: 'Booking',
      status: 'Confirmed',
      supplierStatus: { [provider.name]: 'Paid' },
    })
    toast('Slot booked and mock payment complete')
  }

  return (
    <div className="phone-page service-enquiry-page">
      <Header title={isSlotBooking ? 'Book carpenter slot' : 'Service enquiry'} subtitle={provider.name} back />
      <form className="service-enquiry-form" onSubmit={isSlotBooking ? continueToPayment : submitEnquiry}>
        <section>
          <div className="service-enquiry-provider">
            <div style={{ backgroundImage: `linear-gradient(135deg, rgba(39,35,31,.10), rgba(39,35,31,.38)), url("${provider.images[0]}")` }} />
            <div><span>{isSlotBooking ? 'BOOKING SERVICE' : 'REQUESTING SERVICE'}</span><strong>{provider.name}</strong><p>{provider.rateUnit} · ₹{provider.rate.toLocaleString('en-IN')}</p></div>
          </div>

          {isSlotBooking ? (
            <>
              {!paymentStep ? (
                <>
                  <label><span>Visit date</span><input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label>
                  <label><span>Time slot</span><Select required value={form.timeSlot} onChange={(event) => update('timeSlot', event.target.value)}><option value="">Select a time</option>{timeSlots.map((slot) => <option key={slot}>{slot}</option>)}</Select></label>
                  <label><span>Visit address</span><textarea required value={form.address} onChange={(event) => update('address', event.target.value)} placeholder="Enter full address" /></label>
                  <label><span>Work details</span><textarea value={form.workDetails} onChange={(event) => update('workDetails', event.target.value)} placeholder="Describe the repair or woodwork" /></label>
                  <div className="service-action-row">
                    <button type="button" onClick={() => navigate('/chat')}><MessageCircle size={17} /> Chat</button>
                    <a href={`tel:${provider.mobile || ''}`}><Phone size={17} /> Call</a>
                  </div>
                </>
              ) : (
                <div className="mock-payment">
                  <span>MOCK PAYMENT</span>
                  <h2>₹{provider.rate.toLocaleString('en-IN')} <small>{provider.rateUnit}</small></h2>
                  <p>{form.date} · {form.timeSlot}</p>
                  <p>{form.address}</p>
                  {paid ? (
                    <button type="button" className="service-enquiry-submit" onClick={() => navigate('/buyer/enquiries')}>View booking</button>
                  ) : (
                    <button type="button" className="service-enquiry-submit" onClick={confirmBooking}>Pay & Confirm Slot</button>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <label><span>Work location</span><input required value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="Enter city or site address" /></label>
              <label><span>Preferred date</span><input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label>
              <label><span>Quantity / scope</span><input value={form.quantity} onChange={(event) => update('quantity', event.target.value)} placeholder="Example: 50 cu ft or 2 rooms" /></label>
              <label><span>Work details</span><textarea required value={form.workDetails} onChange={(event) => update('workDetails', event.target.value)} placeholder="Describe the work, dimensions and requirements" /></label>
              <label className="service-photo-upload">
                <input type="file" accept="image/*" multiple onChange={(event) => setPhotos(Array.from(event.target.files || []))} />
                <Camera size={19} />
                <span>{photos.length ? `${photos.length} photo${photos.length > 1 ? 's' : ''} selected` : 'Upload site photos'}</span>
              </label>
            </>
          )}
        </section>
        {!isSlotBooking && <button type="submit" className="service-enquiry-submit"><MessageCircle size={18} /> Send enquiry</button>}
        {isSlotBooking && !paymentStep && <button type="submit" className="service-enquiry-submit">Continue to Payment</button>}
      </form>
    </div>
  )
}
