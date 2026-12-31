import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { BriefcaseBusiness, CalendarCheck, Camera, IndianRupee, MapPin, MessageCircle, ShoppingCart, Star, Store, Wrench } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import ExploreButtons from '../../components/shared/ExploreButtons'
import LanguageSelector from '../../components/shared/LanguageSelector'

export default function ProviderPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, toast, cart, availabilitySlots, addAvailabilitySlot, deleteAvailabilitySlot, serviceBookings, updateServiceBooking, setSlotStatus, serviceListings, addServiceListing, updateServiceListing } = useStore()
  const view = location.pathname.split('/').pop()
  const isDashboard = view === 'provider'
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [start, setStart] = useState('10:00')
  const [end, setEnd] = useState('11:00')
  const [repeatWeekly, setRepeatWeekly] = useState(false)
  const [editingProfile, setEditingProfile] = useState(false)
  const [providerProfile, setProviderProfile] = useState({
    name: 'Suresh Acharya',
    workType: 'Carpenter',
    experience: '8 years',
    serviceArea: 'Indiranagar & Bengaluru',
    visitCharge: '₹499 per visit',
    portfolio: '12 completed projects',
  })

  const signOut = () => {
    logout()
    navigate('/', { replace: true })
  }

  const cards = {
    dashboard: [
      { title: 'My Services', copy: '2 active service listings', icon: Store, to: '/provider/services' },
      { title: 'Upcoming Bookings', copy: '3 bookings this week', icon: CalendarCheck, to: '/provider/bookings' },
      { title: 'Customer Enquiries', copy: '5 new enquiries', icon: MessageCircle, to: '/provider/enquiries' },
    ],
    services: [
      { title: 'Home Visit Carpenter', copy: 'Available - Rs. 299 per visit', icon: Store },
      { title: 'Custom Woodwork', copy: 'Available - Quote on request', icon: BriefcaseBusiness },
    ],
    bookings: [
      { title: 'Rahul Mehta', copy: 'Carpenter visit - 2 Jan, 10:00 AM', icon: CalendarCheck },
      { title: 'Greenleaf Timbers', copy: 'Furniture fitting - 4 Jan, 2:00 PM', icon: CalendarCheck },
    ],
    enquiries: [
      { title: 'Wardrobe repair enquiry', copy: 'New - Mumbai', icon: MessageCircle },
      { title: 'Office furniture enquiry', copy: 'Replied - Pune', icon: MessageCircle },
    ],
    chat: [
      { title: 'Rahul Mehta', copy: 'Requesting wardrobe repair', icon: MessageCircle, to: '/chat' },
      { title: 'Apex Interiors', copy: 'Quotation requested', icon: MessageCircle, to: '/chat' },
    ],
  }

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Service Provider Profile" back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card">
            <div className="role-profile-avatar"><span>{providerProfile.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span><button type="button" onClick={() => toast('Profile photo upload opened')}><Camera size={14} /></button></div>
            <strong>{providerProfile.name}</strong>
            <small>{providerProfile.workType} · {providerProfile.experience} experience</small>
            <b><Star size={14} fill="currentColor" /> 4.8 (46 reviews)</b>
          </section>
          {editingProfile ? (
            <form
              className="quotation-form"
              onSubmit={(e) => {
                e.preventDefault()
                setEditingProfile(false)
                toast('Provider profile updated')
              }}
            >
              <div className="quotation-form-heading"><h2>Edit provider profile</h2><span>Saved locally</span></div>
              <label className="quotation-full-field"><span>Full name</span><input value={providerProfile.name} onChange={(e) => setProviderProfile({ ...providerProfile, name: e.target.value })} /></label>
              <div className="quotation-fields">
                <label><span>Work type</span><input value={providerProfile.workType} onChange={(e) => setProviderProfile({ ...providerProfile, workType: e.target.value })} /></label>
                <label><span>Experience</span><input value={providerProfile.experience} onChange={(e) => setProviderProfile({ ...providerProfile, experience: e.target.value })} /></label>
              </div>
              <label className="quotation-full-field"><span>Service area</span><input value={providerProfile.serviceArea} onChange={(e) => setProviderProfile({ ...providerProfile, serviceArea: e.target.value })} /></label>
              <div className="quotation-fields">
                <label><span>Visit charge</span><input value={providerProfile.visitCharge} onChange={(e) => setProviderProfile({ ...providerProfile, visitCharge: e.target.value })} /></label>
                <label><span>Portfolio</span><input value={providerProfile.portfolio} onChange={(e) => setProviderProfile({ ...providerProfile, portfolio: e.target.value })} /></label>
              </div>
              <div className="profile-action-row">
                <button type="button" onClick={() => setEditingProfile(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          ) : (
            <>
              <section className="logistics-settings-card">
                <button type="button"><i><Wrench size={17} /></i><span><strong>Work type</strong><small>{providerProfile.workType}</small></span></button>
                <button type="button"><i><BriefcaseBusiness size={17} /></i><span><strong>Experience</strong><small>{providerProfile.experience}</small></span></button>
                <button type="button"><i><MapPin size={17} /></i><span><strong>Service area</strong><small>{providerProfile.serviceArea}</small></span></button>
                <button type="button"><i><IndianRupee size={17} /></i><span><strong>Visit charge</strong><small>{providerProfile.visitCharge}</small></span></button>
                <button type="button"><i><Store size={17} /></i><span><strong>Portfolio</strong><small>{providerProfile.portfolio}</small></span></button>
                <button type="button" onClick={() => navigate('/cart')}><i><ShoppingCart size={17} /></i><span><strong>My Cart ({cart.length})</strong><small>View saved products & checkout</small></span></button>
                <LanguageSelector variant="logistics" />
              </section>
              <div className="profile-action-row"><button type="button" onClick={() => setEditingProfile(true)}>Edit profile</button><button type="button" onClick={() => toast('Profile photo upload opened')}>Photo</button></div>
            </>
          )}
          <button className="buyer-profile-logout" onClick={signOut}>Logout</button>
        </main>
      </div>
    )
  }

  if (view === 'services') {
    const listings = serviceListings.length ? serviceListings : [
      { id: 'demo-service-1', title: 'Home Visit Carpenter', price: 299, serviceArea: 'Mumbai', status: 'Active' },
    ]
    return (
      <div className="phone-page">
        <Header title="Services" back />
        <main className="page-content">
          <div className="buyer-setting-card">
            {listings.map((listing) => (
              <button key={listing.id}>
                <i><Store size={17} /></i>
                <span><strong>{listing.title}</strong><small>₹{listing.price} · {listing.serviceArea} · {listing.status}</small></span>
              </button>
            ))}
          </div>
          <button className="btn btn-primary full" onClick={() => addServiceListing({ title: 'Custom Woodwork', price: 499, serviceArea: 'Mumbai', status: 'Active' })}>Add demo service</button>
        </main>
      </div>
    )
  }

  if (view === 'bookings') {
    const providerSlots = availabilitySlots.filter((slot) => slot.providerId === 'sp9')
    const addSlot = () => {
      if (date < new Date().toISOString().slice(0, 10)) { toast('Past dates are not allowed', 'error'); return }
      if (start >= end) { toast('End time must be after start time', 'error'); return }
      if (providerSlots.some((slot) => slot.date === date && start < slot.end && end > slot.start)) {
        toast('This slot overlaps an existing slot', 'error')
        return
      }
      addAvailabilitySlot({ providerId: 'sp9', date, start, end, repeatWeekly })
      toast('Availability slot added')
    }
    return (
      <div className="phone-page">
        <Header title="Bookings" back />
        <main className="page-content">
          <section className="availability-card">
            <h2>Availability</h2>
            <div className="availability-form">
              <label><span>Date</span><input type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => setDate(event.target.value)} /></label>
              <label><span>Start</span><input type="time" value={start} onChange={(event) => setStart(event.target.value)} /></label>
              <label><span>End</span><input type="time" value={end} onChange={(event) => setEnd(event.target.value)} /></label>
            </div>
            <label className="terms-row"><input type="checkbox" checked={repeatWeekly} onChange={(event) => setRepeatWeekly(event.target.checked)} /><span>Repeat weekly</span></label>
            <button className="btn btn-primary full" onClick={addSlot}>Add slot</button>
            <div className="slot-list provider-slots">
              {providerSlots.map((slot) => (
                <div key={slot.id} className="provider-slot">
                  <div><strong>{slot.date}</strong><span>{slot.start} - {slot.end}</span></div>
                  <small>{slot.status}</small>
                  {slot.status === 'Available' && <button onClick={() => deleteAvailabilitySlot(slot.id)}>Delete</button>}
                </div>
              ))}
              {!providerSlots.length && <p className="empty-inline">No availability slots yet.</p>}
            </div>
          </section>
          <section>
            <div className="section-heading"><div><span>REQUESTS</span><h2>Booking requests</h2></div></div>
            <div className="buyer-setting-card">
              {serviceBookings.map((booking) => (
                <button key={booking.id} onClick={() => {}}>
                  <span><strong>{booking.customer}</strong><small>{booking.date} · {booking.address}</small></span>
                  <small>{booking.status}</small>
                </button>
              ))}
            </div>
            {serviceBookings.map((booking) => booking.status === 'Requested' && (
              <div className="profile-action-row" key={`action-${booking.id}`}>
                <button onClick={() => { updateServiceBooking(booking.id, { status: 'Rejected' }); setSlotStatus(booking.slotId, 'Available'); toast('Booking rejected') }}>Reject</button>
                <button className="btn btn-primary" onClick={() => { updateServiceBooking(booking.id, { status: 'Booked' }); setSlotStatus(booking.slotId, 'Booked'); toast('Booking accepted') }}>Accept</button>
              </div>
            ))}
          </section>
        </main>
      </div>
    )
  }

  const title = isDashboard ? 'Service Provider Dashboard' : `${view.charAt(0).toUpperCase()}${view.slice(1)}`
  return (
    <div className="phone-page">
      <Header title={title} back={!isDashboard} />
      <main className="page-content">
        {isDashboard && <ExploreButtons />}
        {isDashboard && <section className="buyer-hero"><div><span>SERVICE PROVIDER</span><h2>Grow your woodwork business</h2><p>Manage services, bookings and customer enquiries.</p></div><BriefcaseBusiness size={42} /></section>}
        <section>
          <div className="section-heading"><div><span>DEMO DATA</span><h2>{isDashboard ? 'Quick overview' : title}</h2></div></div>
          <div className="buyer-setting-card">
            {(cards[view] || cards.dashboard).map(({ title: cardTitle, copy, icon: Icon, to }) => (
              <button key={cardTitle} onClick={() => { if (to) navigate(to); else toast(`${cardTitle} selected`) }}>
                <i><Icon size={17} /></i><span><strong>{cardTitle}</strong><small>{copy}</small></span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
