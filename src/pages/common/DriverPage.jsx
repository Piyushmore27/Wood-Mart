import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, Building2, Camera, CheckCircle2, Clock, MapPin, MessageCircle, Navigation, Phone, ShoppingCart, Store, Truck, XCircle } from 'lucide-react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import 'leaflet/dist/leaflet.css'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import LanguageSelector from '../../components/shared/LanguageSelector'
import Select from '../../components/ui/Select'

const HUB_LOCATIONS = [
  { id: 'mumbai', name: 'Mumbai (Andheri East)', coords: [19.1136, 72.8697] },
  { id: 'bhiwandi', name: 'Bhiwandi Timber Yard', coords: [19.2813, 73.0483] },
  { id: 'navi-mumbai', name: 'Navi Mumbai (Vashi)', coords: [19.0771, 72.9986] },
  { id: 'thane', name: 'Thane West', coords: [19.2183, 72.9781] },
  { id: 'pune', name: 'Pune (Chakan MIDC)', coords: [18.7606, 73.8636] },
  { id: 'nashik', name: 'Nashik Timber Hub', coords: [19.9975, 73.7898] },
  { id: 'surat', name: 'Surat GIDC', coords: [21.1702, 72.8311] },
]

const EARNINGS_DATA = [
  { day: 'Mon', amount: 3200 },
  { day: 'Tue', amount: 4800 },
  { day: 'Wed', amount: 4100 },
  { day: 'Thu', amount: 6400 },
  { day: 'Fri', amount: 5900 },
  { day: 'Sat', amount: 7200 },
]

const TRIP_ANALYTICS_DATA = [
  { day: 'Mon', trips: 2 },
  { day: 'Tue', trips: 3 },
  { day: 'Wed', trips: 2 },
  { day: 'Thu', trips: 4 },
  { day: 'Fri', trips: 3 },
  { day: 'Sat', trips: 4 },
]

function haversineKm([lat1, lon1], [lat2, lon2]) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function formatDuration(minutes) {
  const hrs = Math.floor(minutes / 60)
  const mins = Math.round(minutes % 60)
  return hrs > 0 ? `${hrs} hr ${mins} min` : `${mins} min`
}

function FitRouteBounds({ positions }) {
  const map = useMap()
  useEffect(() => {
    if (positions?.length >= 2) {
      map.fitBounds(positions, { padding: [28, 28] })
    }
  }, [map, positions])
  return null
}

export default function DriverPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, toast, user, cart } = useStore()
  const view = location.pathname.split('/').pop()
  const isDashboard = view === 'driver'

  const [newRequests, setNewRequests] = useState([
    { id: 'TRP-5101', route: 'Bhiwandi → Andheri East', material: 'Teak Planks · 4.5T', payout: 6400, distance: '28 km' },
    { id: 'TRP-5102', route: 'Navi Mumbai → Pune', material: 'Marine Plywood · 6T', payout: 9800, distance: '142 km' },
  ])
  const [pendingTrips, setPendingTrips] = useState([
    { id: 'ORD-48271', route: 'Mumbai → Pune', material: 'Teak Wood Planks · 2.5T', payout: 8500, status: 'In Transit' },
  ])
  const [completedTrips, setCompletedTrips] = useState([
    { id: 'ORD-48190', route: 'Thane → Nashik', material: 'Solid Oak Doors · 3T', payout: 8200, date: '30 Dec' },
    { id: 'ORD-48112', route: 'Vashi → Surat', material: 'Pinewood Planks · 8T', payout: 14500, date: '28 Dec' },
  ])

  const [sourceId, setSourceId] = useState('mumbai')
  const [destId, setDestId] = useState('pune')
  const [routeCoords, setRouteCoords] = useState([])
  const [routeInfo, setRouteInfo] = useState({ distanceKm: 0, etaText: '', loading: false })

  const [affiliation, setAffiliation] = useState(user?.driverType === 'independent' ? 'independent' : 'company')
  const [editingProfile, setEditingProfile] = useState(false)
  const [driverProfile, setDriverProfile] = useState({
    name: user?.name || 'Amit Patil',
    city: 'Bengaluru',
    mobile: '+91 98765 47777',
    licence: 'KA0120180004821 · Verified',
    vehicleType: '10T Truck',
    vehicleNumber: 'KA-01-AB-4821',
    capacity: '10 tonnes',
  })
  const belongsToCompany = affiliation === 'company'
  const companyDetails = {
    companyName: user?.companyName || 'SwiftWood Logistics',
    seniorName: 'Rajesh Deshmukh',
    seniorRole: 'Fleet Manager',
    phone: '+919876543210',
  }

  const sourceHub = useMemo(() => HUB_LOCATIONS.find((h) => h.id === sourceId) || HUB_LOCATIONS[0], [sourceId])
  const destHub = useMemo(() => HUB_LOCATIONS.find((h) => h.id === destId) || HUB_LOCATIONS[4], [destId])

  useEffect(() => {
    if (view !== 'map') return
    if (sourceHub.id === destHub.id) {
      setRouteCoords([sourceHub.coords])
      setRouteInfo({ distanceKm: 0, etaText: '0 min', loading: false })
      return
    }
    let cancelled = false
    setRouteInfo((prev) => ({ ...prev, loading: true }))
    const [sLat, sLng] = sourceHub.coords
    const [dLat, dLng] = destHub.coords
    fetch(`https://router.project-osrm.org/route/v1/driving/${sLng},${sLat};${dLng},${dLat}?overview=full&geometries=geojson`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        const route = data?.routes?.[0]
        if (route?.geometry?.coordinates?.length) {
          const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
          const km = Number((route.distance / 1000).toFixed(1))
          const mins = Math.round(route.duration / 60)
          setRouteCoords(coords)
          setRouteInfo({ distanceKm: km, etaText: formatDuration(mins), loading: false })
        } else {
          throw new Error('No OSRM route')
        }
      })
      .catch(() => {
        if (cancelled) return
        const approxKm = Number((haversineKm(sourceHub.coords, destHub.coords) * 1.22).toFixed(1))
        const mins = Math.round((approxKm / 48) * 60)
        setRouteCoords([sourceHub.coords, destHub.coords])
        setRouteInfo({ distanceKm: approxKm, etaText: formatDuration(mins), loading: false })
      })
    return () => { cancelled = true }
  }, [view, sourceHub, destHub])

  const acceptTrip = (trip) => {
    setNewRequests((prev) => prev.filter((item) => item.id !== trip.id))
    setPendingTrips((prev) => [{ id: trip.id, route: trip.route, material: trip.material, payout: trip.payout, status: 'Accepted' }, ...prev])
    toast(`Trip ${trip.id} accepted`)
  }

  const rejectTrip = (trip) => {
    setNewRequests((prev) => prev.filter((item) => item.id !== trip.id))
    toast(`Trip ${trip.id} rejected`)
  }

  const completeTrip = (trip) => {
    setPendingTrips((prev) => prev.filter((item) => item.id !== trip.id))
    setCompletedTrips((prev) => [{ id: trip.id, route: trip.route, material: trip.material, payout: trip.payout, date: 'Today' }, ...prev])
    toast(`Trip ${trip.id} marked completed`)
  }

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Truck Driver Profile" back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card">
            <div className="role-profile-avatar"><span>{driverProfile.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span><button type="button" onClick={() => toast('Profile photo upload opened')}><Camera size={14} /></button></div>
            <strong>{driverProfile.name}</strong>
            <small>Truck Driver · {driverProfile.city} · {belongsToCompany ? companyDetails.companyName : 'Independent'}</small>
          </section>

          <div className="filter-chips">
            <button type="button" className={belongsToCompany ? 'active' : ''} onClick={() => setAffiliation('company')}>Company Driver</button>
            <button type="button" className={!belongsToCompany ? 'active' : ''} onClick={() => setAffiliation('independent')}>Independent Driver</button>
          </div>

          {belongsToCompany && (
            <section className="logistics-list-card tender-card">
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">CONTACT COMPANY</span>
                  <strong>{companyDetails.companyName}</strong>
                </div>
                <span className="logistics-status"><Building2 size={12} /> Company</span>
              </div>
              <div className="tender-meta-grid">
                <div><span>Senior: <strong>{companyDetails.seniorName}</strong></span></div>
                <div><span>{companyDetails.seniorRole}</span></div>
              </div>
              <div className="logistics-actions">
                <a href={`tel:${companyDetails.phone}`}><Phone size={15} /> Call</a>
                <button type="button" className="btn btn-primary" onClick={() => navigate(`/chat?name=${encodeURIComponent(companyDetails.seniorName)}&phone=${encodeURIComponent(companyDetails.phone)}`)}><MessageCircle size={15} /> Chat</button>
              </div>
            </section>
          )}

          {editingProfile ? (
            <form
              className="quotation-form"
              onSubmit={(e) => {
                e.preventDefault()
                setEditingProfile(false)
                toast('Driver profile updated')
              }}
            >
              <div className="quotation-form-heading"><h2>Edit driver profile</h2><span>Saved locally</span></div>
              <label className="quotation-full-field"><span>Full name</span><input value={driverProfile.name} onChange={(e) => setDriverProfile({ ...driverProfile, name: e.target.value })} /></label>
              <label className="quotation-full-field"><span>City</span><input value={driverProfile.city} onChange={(e) => setDriverProfile({ ...driverProfile, city: e.target.value })} /></label>
              <label className="quotation-full-field"><span>Mobile</span><input value={driverProfile.mobile} onChange={(e) => setDriverProfile({ ...driverProfile, mobile: e.target.value })} /></label>
              <label className="quotation-full-field"><span>Licence</span><input value={driverProfile.licence} onChange={(e) => setDriverProfile({ ...driverProfile, licence: e.target.value })} /></label>
              <div className="quotation-fields">
                <label><span>Vehicle type</span><input value={driverProfile.vehicleType} onChange={(e) => setDriverProfile({ ...driverProfile, vehicleType: e.target.value })} /></label>
                <label><span>Vehicle number</span><input value={driverProfile.vehicleNumber} onChange={(e) => setDriverProfile({ ...driverProfile, vehicleNumber: e.target.value })} /></label>
              </div>
              <label className="quotation-full-field"><span>Capacity</span><input value={driverProfile.capacity} onChange={(e) => setDriverProfile({ ...driverProfile, capacity: e.target.value })} /></label>
              <div className="profile-action-row">
                <button type="button" onClick={() => setEditingProfile(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          ) : (
            <>
              <section className="logistics-settings-card">
                <button type="button"><i><Phone size={17} /></i><span><strong>Mobile</strong><small>{driverProfile.mobile}</small></span></button>
                <button type="button"><i><CheckCircle2 size={17} /></i><span><strong>Licence</strong><small>{driverProfile.licence}</small></span></button>
                <button type="button"><i><Truck size={17} /></i><span><strong>Vehicle type</strong><small>{driverProfile.vehicleType}</small></span></button>
                <button type="button"><i><Store size={17} /></i><span><strong>Vehicle number</strong><small>{driverProfile.vehicleNumber}</small></span></button>
                <button type="button"><i><BarChart3 size={17} /></i><span><strong>Capacity</strong><small>{driverProfile.capacity}</small></span></button>
                <button type="button"><i><Navigation size={17} /></i><span><strong>Completed trips</strong><small>{126 + completedTrips.length} trips</small></span></button>
                <button type="button" onClick={() => navigate('/cart')}><i><ShoppingCart size={17} /></i><span><strong>My Cart ({cart.length})</strong><small>View saved products & checkout</small></span></button>
                <LanguageSelector variant="logistics" />
              </section>
              <div className="profile-action-row"><button type="button" onClick={() => setEditingProfile(true)}>Edit profile</button><button type="button" onClick={() => toast('Licence verified')}>Licence</button></div>
            </>
          )}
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
          <section className="logistics-summary-grid">
            <article className="logistics-summary-card"><i><CheckCircle2 size={17} /></i><span>Completed</span><strong>{126 + completedTrips.length}</strong><small>Total trips</small></article>
            <article className="logistics-summary-card"><i><Truck size={17} /></i><span>Pending</span><strong>{pendingTrips.length}</strong><small>Active trips</small></article>
            <article className="logistics-summary-card"><i><BarChart3 size={17} /></i><span>Earnings</span><strong>₹31.6K</strong><small>This week</small></article>
          </section>

          <section>
            <div className="section-heading"><div><span>INCOMING</span><h2>New trip requests ({newRequests.length})</h2></div></div>
            {newRequests.length ? newRequests.map((trip) => (
              <section className="logistics-list-card tender-card" key={trip.id}>
                <div className="tender-card-head">
                  <div>
                    <span className="tender-id">{trip.id} · {trip.distance}</span>
                    <strong>{trip.route}</strong>
                  </div>
                  <span className="logistics-status">₹{trip.payout.toLocaleString('en-IN')}</span>
                </div>
                <div className="tender-meta-grid">
                  <div><Store size={13} /><span>{trip.material}</span></div>
                  <div><MapPin size={13} /><span>New request</span></div>
                </div>
                <div className="logistics-actions">
                  <button type="button" onClick={() => rejectTrip(trip)}><XCircle size={15} /> Reject</button>
                  <button type="button" className="btn btn-primary" onClick={() => acceptTrip(trip)}><CheckCircle2 size={15} /> Accept</button>
                </div>
              </section>
            )) : <div className="quotation-history-empty"><p>No new trip requests right now.</p></div>}
          </section>

          <section>
            <div className="section-heading"><div><span>ACTIVE</span><h2>Pending trips ({pendingTrips.length})</h2></div></div>
            <div className="logistics-list-card">
              {pendingTrips.length ? pendingTrips.map((trip) => (
                <button type="button" key={trip.id} onClick={() => completeTrip(trip)}>
                  <i><Truck size={17} /></i>
                  <span><strong>{trip.id} · {trip.route}</strong><small>{trip.material} · ₹{trip.payout.toLocaleString('en-IN')}</small></span>
                  <span className="logistics-status">Mark done</span>
                </button>
              )) : <button type="button"><i><Truck size={17} /></i><span><strong>No pending trips</strong><small>Accept a request above</small></span></button>}
            </div>
          </section>

          <section>
            <div className="section-heading"><div><span>HISTORY</span><h2>Completed trips ({completedTrips.length})</h2></div></div>
            <div className="logistics-list-card">
              {completedTrips.map((trip) => (
                <button type="button" key={trip.id}>
                  <i><CheckCircle2 size={17} /></i>
                  <span><strong>{trip.id} · {trip.route}</strong><small>{trip.material} · {trip.date}</small></span>
                  <span className="logistics-status">₹{trip.payout.toLocaleString('en-IN')}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="logistics-chart-card">
            <div className="section-heading"><div><span>EARNINGS</span><h2>Weekly earnings (₹)</h2></div></div>
            <ResponsiveContainer width="100%" height={170}>
              <LineChart data={EARNINGS_DATA} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fill: '#858078', fontSize: 10 }} axisLine={{ stroke: '#eee8df' }} tickLine={false} />
                <YAxis tick={{ fill: '#858078', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#8C021C" strokeWidth={3} dot={{ r: 3, fill: '#fff', stroke: '#8C021C', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </section>

          <section className="logistics-chart-card">
            <div className="section-heading"><div><span>ANALYTICS</span><h2>Trips completed</h2></div></div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={TRIP_ANALYTICS_DATA} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fill: '#858078', fontSize: 10 }} axisLine={{ stroke: '#eee8df' }} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: '#858078', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="trips" fill="#8C021C" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </section>
        </>}

        {view === 'trips' && (
          <div className="logistics-list-card">
            {pendingTrips.map((trip) => (
              <button type="button" key={trip.id}><i><Truck size={17} /></i><span><strong>{trip.id}</strong><small>{trip.route} · {trip.status}</small></span><span className="logistics-status">Pending</span></button>
            ))}
            {completedTrips.map((trip) => (
              <button type="button" key={trip.id}><i><CheckCircle2 size={17} /></i><span><strong>{trip.id}</strong><small>{trip.route} · Delivered</small></span><span className="logistics-status">Done</span></button>
            ))}
          </div>
        )}

        {view === 'map' && (
          <>
            <section className="quotation-form" style={{ marginBottom: 12 }}>
              <div className="quotation-form-heading"><h2>Route Planner</h2><span>OSRM Demo</span></div>
              <label className="quotation-full-field">
                <span><MapPin size={13} /> Source</span>
                <Select value={sourceId} onChange={(e) => setSourceId(e.target.value)}>
                  {HUB_LOCATIONS.map((hub) => <option key={hub.id} value={hub.id}>{hub.name}</option>)}
                </Select>
              </label>
              <label className="quotation-full-field">
                <span><Navigation size={13} /> Destination</span>
                <Select value={destId} onChange={(e) => setDestId(e.target.value)}>
                  {HUB_LOCATIONS.map((hub) => <option key={hub.id} value={hub.id}>{hub.name}</option>)}
                </Select>
              </label>
              <div className="logistics-summary-grid" style={{ margin: '10px 0 0', gridTemplateColumns: '1fr 1fr' }}>
                <article className="logistics-summary-card"><i><Navigation size={16} /></i><span>Distance</span><strong>{routeInfo.loading ? '...' : `${routeInfo.distanceKm} km`}</strong><small>Driving route</small></article>
                <article className="logistics-summary-card"><i><Clock size={16} /></i><span>ETA</span><strong>{routeInfo.loading ? '...' : routeInfo.etaText}</strong><small>Estimated time</small></article>
              </div>
            </section>
            <section className="logistics-tracking-card">
              <MapContainer center={sourceHub.coords} zoom={8} scrollWheelZoom={false} className="seller-logistics-map">
                <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {routeCoords.length >= 2 && (
                  <>
                    <Polyline positions={routeCoords} pathOptions={{ color: '#8C021C', weight: 5 }} />
                    <FitRouteBounds positions={routeCoords} />
                  </>
                )}
                <Marker position={sourceHub.coords}><Popup>Source: {sourceHub.name}</Popup></Marker>
                <Marker position={destHub.coords}><Popup>Destination: {destHub.name}</Popup></Marker>
              </MapContainer>
            </section>
          </>
        )}

        {view === 'chat' && (
          <div className="logistics-list-card">
            <button type="button" onClick={() => navigate('/chat?name=SwiftWood%20Logistics')}><i><MessageCircle size={17} /></i><span><strong>SwiftWood Logistics</strong><small>Pickup confirmed · 10:42 AM</small></span></button>
            <button type="button" onClick={() => navigate('/chat?name=Rahul%20Mehta')}><i><MessageCircle size={17} /></i><span><strong>Rahul Mehta</strong><small>Delivery address confirmed</small></span></button>
          </div>
        )}
      </main>
    </div>
  )
}
