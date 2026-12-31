import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MapContainer, Marker, Polyline, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, Search, Truck } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

const clients = [
  { id: 'c1', name: 'Rahul Mehta', city: 'Mumbai', tag: 'Regular', lastOrder: '28 Dec 2026', business: '₹4,82,000', phone: '+919876543210', history: [{ id: 'ORD-48271', date: '28 Dec', items: 'Teak Wood Planks', amount: '₹88,500' }] },
  { id: 'c2', name: 'Greenleaf Timbers', city: 'Pune', tag: 'Bulk', lastOrder: '26 Dec 2026', business: '₹12,60,000', phone: '+919822011220', history: [{ id: 'ORD-48190', date: '26 Dec', items: 'Marine Plywood', amount: '₹2,40,000' }] },
  { id: 'c3', name: 'Apex Interiors', city: 'Navi Mumbai', tag: 'New', lastOrder: '24 Dec 2026', business: '₹86,000', phone: '+919988766554', history: [{ id: 'ORD-48144', date: '24 Dec', items: 'Oak Doors', amount: '₹86,000' }] },
  { id: 'c4', name: 'Sangam Furniture', city: 'Thane', tag: 'Regular', lastOrder: '21 Dec 2026', business: '₹3,14,000', phone: '+919820445566', history: [{ id: 'ORD-48092', date: '21 Dec', items: 'Plywood Sheets', amount: '₹1,24,000' }] },
  { id: 'c5', name: 'UrbanNest Homes', city: 'Mumbai', tag: 'Bulk', lastOrder: '18 Dec 2026', business: '₹8,75,000', phone: '+919822788990', history: [{ id: 'ORD-47980', date: '18 Dec', items: 'Teak & Oak', amount: '₹3,85,000' }] },
  { id: 'c6', name: 'Shree Wood Works', city: 'Surat', tag: 'Regular', lastOrder: '15 Dec 2026', business: '₹2,28,000', phone: '+919979001122', history: [{ id: 'ORD-47851', date: '15 Dec', items: 'MDF Boards', amount: '₹72,000' }] },
  { id: 'c7', name: 'Anand Carpentry', city: 'Nashik', tag: 'New', lastOrder: '12 Dec 2026', business: '₹54,000', phone: '+919823330011', history: [{ id: 'ORD-47720', date: '12 Dec', items: 'Hardware Kit', amount: '₹54,000' }] },
  { id: 'c8', name: 'Kartik Modulars', city: 'Bengaluru', tag: 'Bulk', lastOrder: '9 Dec 2026', business: '₹9,42,000', phone: '+919900112233', history: [{ id: 'ORD-47602', date: '9 Dec', items: 'Plywood & Laminates', amount: '₹4,10,000' }] },
  { id: 'c9', name: 'Mehta Construction', city: 'Ahmedabad', tag: 'Regular', lastOrder: '5 Dec 2026', business: '₹5,18,000', phone: '+919825600778', history: [{ id: 'ORD-47488', date: '5 Dec', items: 'Timber Bundle', amount: '₹1,75,000' }] },
]

const contacts = [
  { id: 'sp1', name: 'HomeFix Carpenters', type: 'Service Providers', city: 'Mumbai', last: 'Slot confirmed for 2 Jan', unread: 2, phone: '+919876541111' },
  { id: 'sp2', name: 'Bharat Wood Supply', type: 'Service Providers', city: 'Pune', last: 'Sent a bulk supply quote', unread: 0, phone: '+919876542222' },
  { id: 'in1', name: 'Suresh Carpenter', type: 'Individuals', city: 'Thane', last: 'I can finish on Saturday', unread: 1, phone: '+919876543333' },
  { id: 'in2', name: 'Vinod Painter', type: 'Individuals', city: 'Navi Mumbai', last: 'Paint estimate shared', unread: 0, phone: '+919876544444' },
  { id: 'in3', name: 'Ramesh Polisher', type: 'Individuals', city: 'Mumbai', last: 'Available tomorrow', unread: 3, phone: '+919876545555' },
  { id: 'lo1', name: 'SwiftWood Logistics', type: 'Logistics', city: 'Mumbai', last: 'Shipment is in transit', unread: 2, phone: '+919876546666' },
  { id: 'lo2', name: 'Amit Patil', type: 'Logistics', city: 'Pune', last: 'Vehicle arrived for pickup', unread: 0, phone: '+919876547777' },
]

const partners = [
  { id: 'p1', name: 'SwiftWood Logistics', type: 'Logistics Company', city: 'Mumbai', vehicle: 'Fleet: 12 trucks', area: 'Maharashtra & Gujarat', rating: '4.8', phone: '+919876546666' },
  { id: 'p2', name: 'Bharat Roadways', type: 'Logistics Company', city: 'Pune', vehicle: 'Fleet: 28 trucks', area: 'West India', rating: '4.6', phone: '+919876548888' },
  { id: 'p3', name: 'Amit Patil', type: 'Truck Driver', city: 'Mumbai', vehicle: 'MH-01-AB-4821 · 10T', area: 'Mumbai to Pune', rating: '4.9', phone: '+919876547777' },
  { id: 'p4', name: 'Shabbir Khan', type: 'Truck Driver', city: 'Thane', vehicle: 'MH-04-CD-1290 · 16T', area: 'Navi Mumbai & Konkan', rating: '4.7', phone: '+919876549999' },
]

export default function SellerWorkspace() {
  const location = useLocation()
  const navigate = useNavigate()
  const view = location.pathname.split('/').pop()
  const { shipments } = useStore()
  const [query, setQuery] = useState('')
  const [client, setClient] = useState(null)
  const [contactFilter, setContactFilter] = useState('All')
  const [logisticsTab, setLogisticsTab] = useState('Shipments')
  const [shipment, setShipment] = useState(null)

  if (view === 'clients') {
    const filtered = clients.filter((item) => `${item.name} ${item.city} ${item.tag}`.toLowerCase().includes(query.toLowerCase()))
    if (client) {
      return (
        <div className="phone-page">
          <Header title={client.name} back={() => setClient(null)} />
          <main className="page-content">
            <section className="buyer-setting-card">
              <button><span><strong>{client.city}</strong><small>{client.tag} client · Last order {client.lastOrder}</small></span></button>
              <button><span><strong>Total business</strong><small>{client.business}</small></span></button>
            </section>
            <div className="profile-action-row">
              <a className="service-action-link" href={`tel:${client.phone}`}><Phone size={16} /> Call</a>
              <button className="btn btn-primary" onClick={() => navigate(`/chat?name=${encodeURIComponent(client.name)}&phone=${encodeURIComponent(client.phone)}`)}><MessageCircle size={16} /> Chat</button>
            </div>
            <div className="section-heading"><div><span>ORDERS</span><h2>Order history</h2></div></div>
            <div className="buyer-setting-card">
              {client.history.map((order) => <button key={order.id}><span><strong>{order.id}</strong><small>{order.date} · {order.items}</small></span><strong>{order.amount}</strong></button>)}
            </div>
          </main>
        </div>
      )
    }
    return (
      <div className="phone-page">
        <Header title="Clients" back />
        <main className="page-content">
          <label className="search-bar"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clients" /></label>
          <div className="buyer-setting-card">
            {filtered.map((item) => (
              <button key={item.id} onClick={() => setClient(item)}>
                <i><CheckCircle2 size={17} /></i>
                <span><strong>{item.name}</strong><small>{item.city} · {item.tag} · Last: {item.lastOrder}</small><small>{item.business}</small></span>
              </button>
            ))}
          </div>
          {!filtered.length && <div className="empty-state"><h3>No clients found</h3><p>Try another name or city.</p></div>}
        </main>
      </div>
    )
  }

  if (view === 'contacts' || view === 'chat') {
    const filtered = contacts.filter((item) => (contactFilter === 'All' || item.type === contactFilter) && `${item.name} ${item.city} ${item.type}`.toLowerCase().includes(query.toLowerCase()))
    return (
      <div className="phone-page">
        <Header title="Contacts" back />
        <main className="page-content">
          <label className="search-bar"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search contacts" /></label>
          <div className="filter-chips">
            {['All', 'Service Providers', 'Individuals', 'Logistics'].map((filter) => <button key={filter} className={contactFilter === filter ? 'active' : ''} onClick={() => setContactFilter(filter)}>{filter}</button>)}
          </div>
          <div className="buyer-setting-card">
            {filtered.map((item) => (
              <article className="contact-row" key={item.id}>
                <button className="contact-main" onClick={() => navigate(`/chat?name=${encodeURIComponent(item.name)}&phone=${encodeURIComponent(item.phone)}`)}>
                  <i><MessageCircle size={17} /></i>
                  <span><strong>{item.name}</strong><small>{item.type} · {item.city}</small><small>{item.last}</small></span>
                  {item.unread > 0 && <b className="unread-count">{item.unread}</b>}
                </button>
                <div className="contact-actions">
                  <a href={`tel:${item.phone}`} aria-label={`Call ${item.name}`}><Phone size={15} /> Call</a>
                  <button onClick={() => navigate(`/chat?name=${encodeURIComponent(item.name)}&phone=${encodeURIComponent(item.phone)}`)}><MessageCircle size={15} /> Chat</button>
                </div>
              </article>
            ))}
          </div>
          {!filtered.length && <div className="empty-state"><h3>No contacts found</h3><p>Try another filter or search.</p></div>}
        </main>
      </div>
    )
  }

  if (shipment) {
    return (
      <div className="phone-page">
        <Header title={`Shipment ${shipment.id}`} back={() => setShipment(null)} />
        <main className="page-content">
          <MapContainer center={[19.076, 72.8777]} zoom={11} scrollWheelZoom={false} className="seller-logistics-map">
            <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Polyline positions={[[19.05,72.85],[19.076,72.8777],[19.12,72.92]]} pathOptions={{ color:'#8C021C', weight:5 }} />
            <Marker position={[19.076,72.8777]} />
          </MapContainer>
          <div className="tracking-timeline seller-timeline">
            {['Booked','Picked Up','In Transit','Out for Delivery','Delivered'].map((step, index) => <div key={step} className={index <= 2 ? 'done' : ''}><i /><span>{step}</span></div>)}
          </div>
          <div className="buyer-setting-card">
            <button><span><strong>{shipment.orderId}</strong><small>{shipment.items}</small></span></button>
            <button><span><strong>Pickup</strong><small>{shipment.pickup}</small></span></button>
            <button><span><strong>Drop</strong><small>{shipment.drop}</small></span></button>
            <button><span><strong>Vehicle & driver</strong><small>{shipment.vehicle} · {shipment.driver}</small></span></button>
            <button><span><strong>Charges</strong><small>₹{shipment.charges?.toLocaleString('en-IN')}</small></span></button>
          </div>
          <div className="profile-action-row">
            <a className="service-action-link" href={`tel:${shipment.companyPhone}`}><Phone size={16} /> Company</a>
            <button className="btn btn-primary" onClick={() => navigate('/chat?name=SwiftWood%20Logistics')}><MessageCircle size={16} /> Chat</button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="phone-page">
      <Header title="Logistics" back />
      <main className="page-content">
        <div className="marketplace-tabs">
          {['Shipments', 'Partners'].map((tab) => <button key={tab} className={logisticsTab === tab ? 'active' : ''} onClick={() => setLogisticsTab(tab)}>{tab}</button>)}
        </div>
        {logisticsTab === 'Shipments' ? (
          <div className="buyer-setting-card">
            {shipments.map((item) => (
              <button key={item.id} onClick={() => setShipment(item)}>
                <i><Truck size={17} /></i>
                <span><strong>{item.orderId}</strong><small>{item.status} · {item.pickupDate} → {item.dropDate}</small><small>{item.pickup} → {item.drop}</small><small>{item.vehicle} · {item.driver}</small></span>
                <strong>₹{item.charges?.toLocaleString('en-IN')}</strong>
              </button>
            ))}
          </div>
        ) : (
          <div className="buyer-setting-card">
            {partners.map((partner) => (
              <article className="partner-row" key={partner.id}>
                <button className="partner-main">
                  <i><Truck size={17} /></i>
                  <span><strong>{partner.name}</strong><small>{partner.type} · {partner.city}</small><small>{partner.vehicle}</small><small>{partner.area} · ★ {partner.rating}</small></span>
                </button>
                <div className="contact-actions">
                  <a href={`tel:${partner.phone}`}><Phone size={15} /> Call</a>
                  <button onClick={() => navigate(`/chat?name=${encodeURIComponent(partner.name)}&phone=${encodeURIComponent(partner.phone)}`)}><MessageCircle size={15} /> Chat</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
