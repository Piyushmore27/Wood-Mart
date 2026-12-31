import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MapContainer, Marker, Polyline, TileLayer, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowLeft, Truck } from 'lucide-react'
import { useStore } from '../../store/useStore'

const vehicleIcon = L.divIcon({ className: 'vehicle-marker', html: '<div>🚚</div>', iconSize: [34, 34] })

export default function TrackingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { shipments, updateShipment } = useStore()
  const shipment = shipments.find((item) => item.id === id) || shipments[0]
  const [position, setPosition] = useState(shipment?.position || [19.076, 72.8777])

  useEffect(() => {
    if (!shipment || shipment.status === 'Delivered') return
    const timer = window.setInterval(() => {
      setPosition((current) => {
        const next = [current[0] + 0.002, current[1] + 0.002]
        updateShipment(shipment.id, { position: next, progress: Math.min(100, (shipment.progress || 55) + 2), status: 'In Transit' })
        return next
      })
    }, 3000)
    return () => window.clearInterval(timer)
  }, [shipment?.id])

  const route = useMemo(() => [[19.05, 72.85], [19.065, 72.865], [19.076, 72.8777], position], [position])

  if (!shipment) return <div className="phone-page"><HeaderFallback onBack={() => navigate(-1)} /><main className="page-content"><div className="empty-state"><h3>Shipment not found</h3></div></main></div>

  return (
    <div className="phone-page tracking-page">
      <header className="tracking-header"><button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button><strong>Track shipment</strong><span /></header>
      <MapContainer center={position} zoom={12} scrollWheelZoom={false} className="tracking-map">
        <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={route} pathOptions={{ color: '#8C021C', weight: 5 }} />
        <Marker position={[19.05, 72.85]}><Popup>Pickup</Popup></Marker>
        <Marker position={[19.12, 72.92]}><Popup>Drop</Popup></Marker>
        <Marker position={position} icon={vehicleIcon}><Popup>{shipment.vehicle}</Popup></Marker>
      </MapContainer>
      <main className="tracking-details">
        <div className="tracking-status"><i><Truck size={19} /></i><div><strong>{shipment.status}</strong><span>{shipment.progress}% complete · ETA 2 hours</span></div></div>
        <div className="tracking-timeline">
          {['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'].map((status, index) => <div key={status} className={index <= ['Booked','Picked Up','In Transit','Out for Delivery','Delivered'].indexOf(shipment.status) ? 'done' : ''}><i /><span>{status}</span></div>)}
        </div>
        <section className="buyer-setting-card">
          <button><span><strong>{shipment.orderId}</strong><small>{shipment.items}</small></span></button>
          <button><span><strong>Pickup</strong><small>{shipment.pickup}</small></span></button>
          <button><span><strong>Drop</strong><small>{shipment.drop}</small></span></button>
          <button><span><strong>Driver</strong><small>{shipment.driver} · {shipment.vehicle}</small></span></button>
        </section>
      </main>
    </div>
  )
}

function HeaderFallback({ onBack }) {
  return <header className="tracking-header"><button onClick={onBack}><ArrowLeft size={20} /></button><strong>Track shipment</strong><span /></header>
}
