import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, CheckCircle2, Phone, Truck, UserRound, XCircle } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import ExploreButtons from '../../components/shared/ExploreButtons'
import { useState } from 'react'
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function LogisticsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const view = location.pathname.split('/').pop()
  const { shipments, vehicles, assignVehicle, updateShipment, toast, logout } = useStore()
  const [driver, setDriver] = useState(null)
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
            <div className="role-profile-avatar"><span>SL</span></div>
            <strong>SwiftWood Logistics</strong><small>Mumbai · Logistics Company</small>
          </section>
          <section className="logistics-settings-card">
            <button><i><UserRound size={17} /></i><span><strong>Company details</strong><small>SwiftWood Logistics · Mumbai</small></span></button>
            <button><i><Truck size={17} /></i><span><strong>Fleet size</strong><small>12 trucks</small></span></button>
            <button><i><Truck size={17} /></i><span><strong>Service area</strong><small>Maharashtra and Gujarat</small></span></button>
            <button><i><BarChart3 size={17} /></i><span><strong>Documents</strong><small>RC, GST and insurance uploaded</small></span></button>
          </section>
          <div className="profile-action-row"><button onClick={() => toast('Demo company profile edit opened')}>Edit profile</button><button onClick={() => toast('Documents opened')}>Documents</button></div>
          <button className="buyer-profile-logout" onClick={() => { logout(); navigate('/', { replace: true }) }}>Logout</button>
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
        <section className="logistics-chart-card"><div className="section-heading"><div><span>EARNINGS</span><h2>Weekly</h2></div></div><ResponsiveContainer width="100%" height={180}><LineChart data={earnings} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}><XAxis dataKey="day" tick={{ fill:'#858078', fontSize:10 }} axisLine={{ stroke:'#eee8df' }} tickLine={false} /><YAxis tick={{ fill:'#858078', fontSize:9 }} axisLine={false} tickLine={false} /><Tooltip /><Line type="monotone" dataKey="value" stroke="#8C021C" strokeWidth={3} dot={{ r:3, fill:'#fff', stroke:'#8C021C', strokeWidth:2 }} /></LineChart></ResponsiveContainer></section>
        <section className="logistics-tracking-card"><div className="section-heading"><div><span>LIVE GPS</span><h2>Truck tracking</h2></div></div><MapContainer center={[19.076,72.8777]} zoom={11} scrollWheelZoom={false} className="seller-logistics-map"><TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><Marker position={[19.076,72.8777]}><Popup>MH-01-AB-4821 · On Trip</Popup></Marker><Marker position={[19.12,72.92]}><Popup>MH-04-CD-1290 · Available</Popup></Marker></MapContainer></section>
        <section><div className="section-heading"><div><span>FLEET</span><h2>Drivers</h2></div></div><div className="logistics-list-card">{drivers.map((item) => <article className="driver-row" key={item.id}><button className="driver-main" onClick={() => setDriver(item)}><div className="driver-avatar">{item.photo}</div><span><strong>{item.name}</strong><small>{item.vehicle} · {item.capacity}</small><small>{item.status}{item.shipment !== '—' ? ` · ${item.shipment}` : ''}</small></span><b className={item.status === 'Available' ? 'available' : 'on-trip'}>{item.status}</b></button><div className="contact-actions"><a href={`tel:${item.phone}`}><Phone size={15} /> Call</a><button onClick={() => navigate(`/chat?name=${encodeURIComponent(item.name)}&phone=${encodeURIComponent(item.phone)}`)}>Chat</button></div></article>)}</div></section>
      </main>
    </div>
  )
}
