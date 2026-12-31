import { useLocation, useNavigate } from 'react-router-dom'
import { Camera, MapPin, MessageCircle, Store, Truck } from 'lucide-react'
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function DriverPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, toast } = useStore()
  const view = location.pathname.split('/').pop()
  const isDashboard = view === 'driver'

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Truck Driver Profile" back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card"><div className="role-profile-avatar"><span>AP</span><button><Camera size={14} /></button></div><strong>Amit Patil</strong><small>Truck Driver · Mumbai</small></section>
          <section className="logistics-settings-card"><button><span><strong>Mobile</strong><small>+91 98765 47777</small></span></button><button><span><strong>Licence</strong><small>MH1420110001234 · Verified</small></span></button><button><span><strong>Vehicle type</strong><small>10T Truck</small></span></button><button><span><strong>Vehicle number</strong><small>MH-01-AB-4821</small></span></button><button><span><strong>Capacity</strong><small>10 tonnes</small></span></button><button><span><strong>Completed trips</strong><small>128 trips</small></span></button></section>
          <div className="profile-action-row"><button onClick={() => toast('Demo profile edit opened')}>Edit profile</button><button onClick={() => toast('Licence opened')}>Licence</button></div>
          <button className="buyer-profile-logout" onClick={() => { logout(); navigate('/', { replace: true }) }}>Logout</button>
        </main>
      </div>
    )
  }

  return (
    <div className="phone-page logistics-page">
      <Header title={isDashboard ? 'Driver Dashboard' : view === 'trips' ? 'Trips' : view === 'map' ? 'Live Map' : 'Chat'} back={!isDashboard} />
      <main className="page-content">
        {isDashboard && <>
          <section className="logistics-summary-grid"><article className="logistics-summary-card"><i><Store size={17} /></i><span>Trips</span><strong>128</strong><small>Completed</small></article><article className="logistics-summary-card"><i><Truck size={17} /></i><span>Status</span><strong>On Trip</strong><small>ORD-48271</small></article><article className="logistics-summary-card"><i><MapPin size={17} /></i><span>Distance</span><strong>42 km</strong><small>Today</small></article></section>
          <section className="logistics-tracking-card"><div className="section-heading"><div><span>LIVE GPS</span><h2>Current route</h2></div></div><MapContainer center={[19.076,72.8777]} zoom={12} scrollWheelZoom={false} className="seller-logistics-map"><TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><Marker position={[19.076,72.8777]}><Popup>MH-01-AB-4821</Popup></Marker></MapContainer></section>
        </>}
        {view === 'trips' && <div className="logistics-list-card"><button><i><Truck size={17} /></i><span><strong>ORD-48271</strong><small>Mumbai → Pune · In Transit</small></span></button><button><i><Truck size={17} /></i><span><strong>ORD-48190</strong><small>Thane → Nashik · Delivered</small></span></button></div>}
        {view === 'map' && <MapContainer center={[19.076,72.8777]} zoom={12} scrollWheelZoom={false} className="seller-logistics-map"><TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><Marker position={[19.076,72.8777]} /></MapContainer>}
        {view === 'chat' && <div className="logistics-list-card"><button onClick={() => navigate('/chat?name=SwiftWood%20Logistics')}><i><MessageCircle size={17} /></i><span><strong>SwiftWood Logistics</strong><small>Pickup confirmed · 10:42 AM</small></span></button><button onClick={() => navigate('/chat?name=Rahul%20Mehta')}><i><MessageCircle size={17} /></i><span><strong>Rahul Mehta</strong><small>Delivery address confirmed</small></span></button></div>}
      </main>
    </div>
  )
}
