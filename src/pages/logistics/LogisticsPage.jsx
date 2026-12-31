import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, CalendarDays, Camera, CheckCircle2, FileText, IndianRupee, MapPin, Navigation, Package, Phone, Send, ShieldCheck, ShoppingCart, Star, Truck, UserRound, XCircle } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import ExploreButtons from '../../components/shared/ExploreButtons'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import LanguageSelector from '../../components/shared/LanguageSelector'

const NEARBY_TENDERS = [
  {
    id: 'TND-301',
    title: 'Teak Wood Planks Haulage',
    client: 'Greenleaf Timbers',
    location: 'Bhiwandi → Andheri East, Mumbai',
    distance: '28 km',
    material: 'Teak Wood Planks · 4.5 tonnes',
    budget: '₹16,000 - ₹20,000',
    suggestedAmount: 18500,
    deadline: '2 Jan 2027',
  },
  {
    id: 'TND-302',
    title: 'Marine Plywood Bulk Transfer',
    client: 'Shree Plywood Hub',
    location: 'Navi Mumbai → Chakan, Pune',
    distance: '142 km',
    material: 'Marine Plywood 710 · 220 sheets',
    budget: '₹22,000 - ₹27,000',
    suggestedAmount: 24500,
    deadline: '3 Jan 2027',
  },
  {
    id: 'TND-303',
    title: 'Solid Oak Doors Express',
    client: 'Apex Interiors',
    location: 'Thane West → Lower Parel, Mumbai',
    distance: '34 km',
    material: 'Solid Oak Doors · 30 units',
    budget: '₹12,000 - ₹15,500',
    suggestedAmount: 14000,
    deadline: '4 Jan 2027',
  },
  {
    id: 'TND-304',
    title: 'Sawmill Timber Logs Load',
    client: 'Bharat Timber Co.',
    location: 'Panvel → Surat GIDC',
    distance: '268 km',
    material: 'Seasoned Timber Logs · 10 tonnes',
    budget: '₹34,000 - ₹40,000',
    suggestedAmount: 36500,
    deadline: '5 Jan 2027',
  },
]

const QUOTATION_STATUSES = ['All', 'Sent', 'Viewed', 'Accepted', 'Rejected', 'Expired']

export default function LogisticsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const view = location.pathname.split('/').pop()
  const { shipments, vehicles, assignVehicle, updateShipment, logisticsQuotations, sendLogisticsQuotation, cart, toast, logout } = useStore()
  const [driver, setDriver] = useState(null)
  const [editingProfile, setEditingProfile] = useState(false)
  const [companyProfile, setCompanyProfile] = useState({
    name: 'SwiftWood Logistics',
    city: 'Mumbai, Maharashtra',
    fleetSize: '12 trucks',
    serviceArea: 'Maharashtra & Gujarat',
    phone: '+91 98765 43210',
    gst: '27AABCS8421M1Z5',
  })
  const [quoteTab, setQuoteTab] = useState(location.state?.tender ? 'create' : 'list')
  const [statusFilter, setStatusFilter] = useState('All')
  const [quoteForm, setQuoteForm] = useState({
    tenderTitle: location.state?.tender?.title || '',
    client: location.state?.tender?.client || '',
    route: location.state?.tender?.location || '',
    material: location.state?.tender?.material || '',
    amount: location.state?.tender?.suggestedAmount || 18000,
    deliveryDays: '1-2 days',
    terms: '50% advance on pickup, 50% on proof of delivery.',
  })

  useEffect(() => {
    if (location.state?.tender) {
      const t = location.state.tender
      setQuoteTab('create')
      setQuoteForm({
        tenderTitle: t.title,
        client: t.client,
        route: t.location,
        material: t.material,
        amount: t.suggestedAmount || 18000,
        deliveryDays: '1-2 days',
        terms: '50% advance on pickup, 50% on proof of delivery.',
      })
    }
  }, [location.state])

  const drivers = [
    { id:'d1', name:'Amit Patil', photo:'AP', vehicle:'MH-01-AB-4821', capacity:'10 tonnes', status:'On Trip', shipment:'ORD-48271', phone:'+919876547777' },
    { id:'d2', name:'Shabbir Khan', photo:'SK', vehicle:'MH-04-CD-1290', capacity:'16 tonnes', status:'Available', shipment:'—', phone:'+919876549999' },
    { id:'d3', name:'Ravi Sharma', photo:'RS', vehicle:'MH-02-EF-7602', capacity:'8 tonnes', status:'Available', shipment:'—', phone:'+919876540123' },
  ]

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Company Profile" back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card">
            <div className="role-profile-avatar">
              <span>SL</span>
              <button type="button" aria-label="Update company logo" onClick={() => toast('Company logo upload opened')}><Camera size={14} /></button>
            </div>
            <strong>{companyProfile.name}</strong>
            <small>{companyProfile.city} · Logistics Company</small>
            <b><ShieldCheck size={14} /> Verified Partner · <Star size={12} fill="currentColor" /> 4.9 (112 trips)</b>
          </section>

          <section className="logistics-summary-grid">
            <article className="logistics-summary-card"><i><Truck size={17} /></i><span>Fleet</span><strong>12</strong><small>Trucks</small></article>
            <article className="logistics-summary-card"><i><CheckCircle2 size={17} /></i><span>On-time</span><strong>98%</strong><small>Delivery</small></article>
            <article className="logistics-summary-card"><i><FileText size={17} /></i><span>Quotes</span><strong>{logisticsQuotations.length}</strong><small>Submitted</small></article>
          </section>

          {editingProfile ? (
            <form
              className="quotation-form"
              onSubmit={(e) => {
                e.preventDefault()
                setEditingProfile(false)
                toast('Company profile updated')
              }}
            >
              <div className="quotation-form-heading"><h2>Edit company details</h2><span>Saved locally</span></div>
              <label className="quotation-full-field"><span>Company name</span><input value={companyProfile.name} onChange={(e) => setCompanyProfile({ ...companyProfile, name: e.target.value })} /></label>
              <label className="quotation-full-field"><span>Base city</span><input value={companyProfile.city} onChange={(e) => setCompanyProfile({ ...companyProfile, city: e.target.value })} /></label>
              <label className="quotation-full-field"><span>Service area</span><input value={companyProfile.serviceArea} onChange={(e) => setCompanyProfile({ ...companyProfile, serviceArea: e.target.value })} /></label>
              <label className="quotation-full-field"><span>Contact phone</span><input value={companyProfile.phone} onChange={(e) => setCompanyProfile({ ...companyProfile, phone: e.target.value })} /></label>
              <div className="profile-action-row">
                <button type="button" onClick={() => setEditingProfile(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          ) : (
            <>
              <section className="logistics-settings-card">
                <button type="button"><i><UserRound size={17} /></i><span><strong>Company details</strong><small>{companyProfile.name} · {companyProfile.city}</small></span></button>
                <button type="button"><i><Truck size={17} /></i><span><strong>Fleet size</strong><small>{companyProfile.fleetSize}</small></span></button>
                <button type="button"><i><MapPin size={17} /></i><span><strong>Service area</strong><small>{companyProfile.serviceArea}</small></span></button>
                <button type="button"><i><Phone size={17} /></i><span><strong>Dispatch phone</strong><small>{companyProfile.phone}</small></span></button>
                <button type="button"><i><BarChart3 size={17} /></i><span><strong>GST & Documents</strong><small>{companyProfile.gst} · RC, GST and insurance verified</small></span></button>
                <button type="button" onClick={() => navigate('/cart')}><i><ShoppingCart size={17} /></i><span><strong>My Cart ({cart.length})</strong><small>View saved products & checkout</small></span></button>
                <LanguageSelector variant="logistics" />
              </section>
              <div className="profile-action-row">
                <button type="button" onClick={() => setEditingProfile(true)}>Edit profile</button>
                <button type="button" onClick={() => toast('Documents verified & up to date')}>Documents</button>
              </div>
            </>
          )}
          <button className="buyer-profile-logout" onClick={() => { logout(); navigate('/', { replace: true }) }}>Logout</button>
        </main>
      </div>
    )
  }

  if (view === 'tenders') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Nearby Tenders" subtitle="Open transport tenders near you" back />
        <main className="page-content">
          {NEARBY_TENDERS.map((tender) => (
            <section className="logistics-list-card tender-card" key={tender.id}>
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">{tender.id} · {tender.client}</span>
                  <strong>{tender.title}</strong>
                </div>
                <span className="logistics-status">{tender.distance}</span>
              </div>
              <div className="tender-meta-grid">
                <div><MapPin size={13} /><span>{tender.location}</span></div>
                <div><Package size={13} /><span>{tender.material}</span></div>
                <div><IndianRupee size={13} /><span>Budget: {tender.budget}</span></div>
                <div><CalendarDays size={13} /><span>Deadline: {tender.deadline}</span></div>
              </div>
              <div className="logistics-actions">
                <button type="button" onClick={() => navigate(`/chat?name=${encodeURIComponent(tender.client)}`)}>Ask client</button>
                <button type="button" className="btn btn-primary" onClick={() => navigate('/logistics/quotations', { state: { tender } })}><Send size={15} /> Send Quotation</button>
              </div>
            </section>
          ))}
        </main>
      </div>
    )
  }

  if (view === 'quotations') {
    const filteredQuotations = statusFilter === 'All'
      ? logisticsQuotations
      : logisticsQuotations.filter((q) => q.status === statusFilter)

    const submitQuote = (e) => {
      e.preventDefault()
      if (!quoteForm.tenderTitle.trim() || !quoteForm.route.trim() || !Number(quoteForm.amount)) {
        toast('Please fill tender title, route, and quote amount', 'error')
        return
      }
      sendLogisticsQuotation({
        tenderTitle: quoteForm.tenderTitle.trim(),
        client: quoteForm.client.trim() || 'Direct Client',
        route: quoteForm.route.trim(),
        material: quoteForm.material.trim() || 'Timber Freight',
        amount: Number(quoteForm.amount),
        deliveryDays: quoteForm.deliveryDays,
        terms: quoteForm.terms,
      })
      toast('Quotation sent')
      setStatusFilter('All')
      setQuoteTab('list')
    }

    return (
      <div className="phone-page logistics-page">
        <Header title="Quotations" subtitle="Create & track transport quotes" back />
        <main className="page-content">
          <div className="filter-chips">
            <button type="button" className={quoteTab === 'list' ? 'active' : ''} onClick={() => setQuoteTab('list')}>My Quotations ({logisticsQuotations.length})</button>
            <button type="button" className={quoteTab === 'create' ? 'active' : ''} onClick={() => setQuoteTab('create')}>+ Create Quotation</button>
          </div>

          {quoteTab === 'create' ? (
            <form onSubmit={submitQuote} className="quotation-form">
              <div className="quotation-form-heading"><h2>Send transport quotation</h2><span>INR</span></div>
              <label className="quotation-full-field">
                <span>Tender / Load title</span>
                <input placeholder="e.g. Teak Planks Haulage" value={quoteForm.tenderTitle} onChange={(e) => setQuoteForm({ ...quoteForm, tenderTitle: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Client / Company</span>
                <input placeholder="e.g. Greenleaf Timbers" value={quoteForm.client} onChange={(e) => setQuoteForm({ ...quoteForm, client: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Route (Pickup → Drop)</span>
                <input placeholder="e.g. Bhiwandi → Andheri, Mumbai" value={quoteForm.route} onChange={(e) => setQuoteForm({ ...quoteForm, route: e.target.value })} />
              </label>
              <div className="quotation-fields">
                <label>
                  <span><IndianRupee size={14} /> Quote amount</span>
                  <input type="number" min="0" value={quoteForm.amount} onChange={(e) => setQuoteForm({ ...quoteForm, amount: e.target.value })} />
                </label>
                <label>
                  <span><CalendarDays size={14} /> Transit time</span>
                  <input value={quoteForm.deliveryDays} onChange={(e) => setQuoteForm({ ...quoteForm, deliveryDays: e.target.value })} />
                </label>
              </div>
              <label className="quotation-full-field">
                <span>Material & weight</span>
                <input placeholder="e.g. Marine Plywood · 4.5 tonnes" value={quoteForm.material} onChange={(e) => setQuoteForm({ ...quoteForm, material: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Payment & delivery terms</span>
                <textarea value={quoteForm.terms} onChange={(e) => setQuoteForm({ ...quoteForm, terms: e.target.value })} />
              </label>
              <button type="submit" className="quotation-submit"><Send size={17} /> Send Quotation</button>
            </form>
          ) : (
            <>
              <div className="filter-chips">
                {QUOTATION_STATUSES.map((status) => (
                  <button key={status} type="button" className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)}>{status}</button>
                ))}
              </div>
              {filteredQuotations.length ? filteredQuotations.map((q) => (
                <section className="logistics-list-card tender-card" key={q.id}>
                  <div className="tender-card-head">
                    <div>
                      <span className="tender-id">{q.id} · {q.client}</span>
                      <strong>{q.tenderTitle}</strong>
                    </div>
                    <span className={`quote-status-badge status-${q.status.toLowerCase()}`}>{q.status}</span>
                  </div>
                  <div className="tender-meta-grid">
                    <div><MapPin size={13} /><span>{q.route}</span></div>
                    <div><Package size={13} /><span>{q.material}</span></div>
                    <div><IndianRupee size={13} /><span>Quoted: ₹{Number(q.amount).toLocaleString('en-IN')}</span></div>
                    <div><CalendarDays size={13} /><span>Transit: {q.deliveryDays} · {q.createdAt}</span></div>
                  </div>
                </section>
              )) : (
                <div className="quotation-history-empty"><p>No quotations with status "{statusFilter}".</p></div>
              )}
            </>
          )}
        </main>
      </div>
    )
  }

  if (view === 'chat') return <div className="phone-page logistics-page"><Header title="Logistics Chat" back /><main className="page-content"><div className="logistics-list-card"><button onClick={() => navigate('/chat?name=Rahul%20Mehta')}><i><CheckCircle2 size={17} /></i><span><strong>Rahul Mehta</strong><small>Shipment enquiry · 10:42 AM</small></span><b className="unread-count">2</b></button><button onClick={() => navigate('/chat?name=Greenleaf%20Timbers')}><i><CheckCircle2 size={17} /></i><span><strong>Greenleaf Timbers</strong><small>Pickup confirmed · Yesterday</small></span></button></div></main></div>

  if (view === 'requests') {
    return (
      <div className="phone-page logistics-page"><Header title="Transport Requests" back />
        <main className="page-content">
          {shipments.map((shipment) => (
            <section className="logistics-list-card" key={shipment.id}>
              <button><i><Truck size={17} /></i><span><strong>{shipment.orderId}</strong><small>{shipment.weight} · {shipment.pickup} → {shipment.drop}</small></span><span className="logistics-status">New request</span></button>
              <div className="logistics-actions">
                <button onClick={() => { updateShipment(shipment.id, { status: 'Rejected' }); toast('Transport request rejected') }}><XCircle size={16} /> Reject</button>
                <button className="btn btn-primary" onClick={() => { assignVehicle(shipment.id, vehicles[0]?.id); updateShipment(shipment.id, { status: 'Booked' }); toast(`Quote sent: ₹${shipment.charges}`) }}>Accept · ₹{shipment.charges}</button>
              </div>
            </section>
          ))}
        </main>
      </div>
    )
  }

  if (view === 'shipments') {
    return (
      <div className="phone-page logistics-page"><Header title="Shipments" back />
        <main className="page-content">
          {shipments.map((shipment) => (
            <section className="logistics-list-card" key={shipment.id}>
              <button onClick={() => navigate(`/tracking/${shipment.id}`)}><i><Truck size={17} /></i><span><strong>{shipment.orderId}</strong><small>{shipment.status} · {shipment.vehicle}</small></span><span className="logistics-status">{shipment.status}</span></button>
              <div className="logistics-actions">
                <button onClick={() => updateShipment(shipment.id, { status: 'In Transit' })}>Move in transit</button>
                <button className="btn btn-primary" onClick={() => updateShipment(shipment.id, { status: 'Delivered', progress: 100 })}>Mark delivered</button>
              </div>
            </section>
          ))}
        </main>
      </div>
    )
  }

  const earnings = [{ day: 'Mon', value: 12 }, { day: 'Tue', value: 18 }, { day: 'Wed', value: 15 }, { day: 'Thu', value: 26 }, { day: 'Fri', value: 31 }]
  if (driver) {
    return (
      <div className="phone-page logistics-page">
        <Header title={driver.name} back={() => setDriver(null)} />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card"><div className="role-profile-avatar"><span>{driver.photo}</span></div><strong>{driver.name}</strong><small>{driver.status} · {driver.vehicle}</small></section>
          <section className="logistics-settings-card"><button><span><strong>Vehicle number</strong><small>{driver.vehicle}</small></span></button><button><span><strong>Capacity</strong><small>{driver.capacity}</small></span></button><button><span><strong>Current shipment</strong><small>{driver.shipment}</small></span></button><button><span><strong>Licence</strong><small>DL Verified</small></span></button></section>
          <div className="logistics-actions"><a href={`tel:${driver.phone}`}>Call driver</a><button className="btn btn-primary" onClick={() => navigate(`/chat?name=${encodeURIComponent(driver.name)}&phone=${encodeURIComponent(driver.phone)}`)}>Chat</button></div>
        </main>
      </div>
    )
  }
  return (
    <div className="phone-page logistics-page"><Header title="Logistics Dashboard" />
      <main className="page-content">
        <ExploreButtons />
        <section className="logistics-summary-grid">
          <article className="logistics-summary-card"><i><Truck size={17} /></i><span>Shipments</span><strong>{shipments.length}</strong><small>Active</small></article>
          <article className="logistics-summary-card"><i><UserRound size={17} /></i><span>Drivers</span><strong>{vehicles.length}</strong><small>Available</small></article>
          <article className="logistics-summary-card"><i><BarChart3 size={17} /></i><span>Earnings</span><strong>₹82K</strong><small>This week</small></article>
        </section>
        <section>
          <div className="section-heading"><div><span>TENDERS & QUOTES</span><h2>Quick access</h2></div></div>
          <div className="logistics-list-card">
            <button type="button" onClick={() => navigate('/logistics/tenders')}>
              <i><Navigation size={17} /></i>
              <span><strong>Nearby Tenders</strong><small>{NEARBY_TENDERS.length} open transport tenders near you</small></span>
              <span className="logistics-status">Open</span>
            </button>
            <button type="button" onClick={() => navigate('/logistics/quotations')}>
              <i><FileText size={17} /></i>
              <span><strong>My Quotations</strong><small>{logisticsQuotations.length} quotations · Create & track status</small></span>
              <span className="logistics-status">View</span>
            </button>
          </div>
        </section>
        <section className="logistics-chart-card"><div className="section-heading"><div><span>EARNINGS</span><h2>Weekly</h2></div></div><ResponsiveContainer width="100%" height={180}><LineChart data={earnings} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}><XAxis dataKey="day" tick={{ fill:'#858078', fontSize:10 }} axisLine={{ stroke:'#eee8df' }} tickLine={false} /><YAxis tick={{ fill:'#858078', fontSize:9 }} axisLine={false} tickLine={false} /><Tooltip /><Line type="monotone" dataKey="value" stroke="#8C021C" strokeWidth={3} dot={{ r:3, fill:'#fff', stroke:'#8C021C', strokeWidth:2 }} /></LineChart></ResponsiveContainer></section>
        <section className="logistics-tracking-card"><div className="section-heading"><div><span>LIVE GPS</span><h2>Truck tracking</h2></div></div><MapContainer center={[19.076,72.8777]} zoom={11} scrollWheelZoom={false} className="seller-logistics-map"><TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><Marker position={[19.076,72.8777]}><Popup>MH-01-AB-4821 · On Trip</Popup></Marker><Marker position={[19.12,72.92]}><Popup>MH-04-CD-1290 · Available</Popup></Marker></MapContainer></section>
        <section><div className="section-heading"><div><span>FLEET</span><h2>Drivers</h2></div></div><div className="logistics-list-card">{drivers.map((item) => <article className="driver-row" key={item.id}><button className="driver-main" onClick={() => setDriver(item)}><div className="driver-avatar">{item.photo}</div><span><strong>{item.name}</strong><small>{item.vehicle} · {item.capacity}</small><small>{item.status}{item.shipment !== '—' ? ` · ${item.shipment}` : ''}</small></span><b className={item.status === 'Available' ? 'available' : 'on-trip'}>{item.status}</b></button><div className="contact-actions"><a href={`tel:${item.phone}`}><Phone size={15} /> Call</a><button onClick={() => navigate(`/chat?name=${encodeURIComponent(item.name)}&phone=${encodeURIComponent(item.phone)}`)}>Chat</button></div></article>)}</div></section>
      </main>
    </div>
  )
}
