import { useState } from 'react'
import { ArrowLeft, Box, Copy, Headphones, MapPin, MessageCircle, PackageCheck, ShieldCheck, Truck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'

export default function BuyerOrders() {
  const navigate = useNavigate()
  const { orders, toast } = useStore()
  const [active, setActive] = useState(orders[0]?.id)
  const order = orders.find((item) => item.id === active) || orders[0]

  if (!order) {
    return (
      <div className="phone-page package-tracking-page">
        <header className="package-tracking-header"><button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button><h1>Package information</h1><span /></header>
        <div className="package-empty"><Box size={28} /><h2>No active package</h2><p>Accepted quotations will appear here.</p></div>
      </div>
    )
  }

  const copyOrder = () => {
    navigator.clipboard?.writeText(order.id)
    toast('Order number copied')
  }

  const timeline = [
    { title: `Arrived at ${order.address}`, location: order.address, time: '05:15 AM', date: '29 Dec 2026', active: true },
    { title: 'Departed from supplier depot', location: order.supplier, time: '01:15 PM', date: '28 Dec 2026', active: true },
    { title: 'Arrived at local depot', location: 'Mumbai distribution centre', time: '11:48 AM', date: '28 Dec 2026', active: false },
  ]

  return (
    <div className="phone-page package-tracking-page">
      <header className="package-tracking-header">
        <button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <h1>Package information</h1>
        <button className="package-scan" aria-label="Package details"><Box size={18} /></button>
      </header>

      <main className="package-tracking-content">
        <section className="package-summary">
          <div className="package-icon"><Box size={24} /></div>
          <div>
            <button className="package-order-number" onClick={copyOrder}><strong>Order: #{order.id}</strong><Copy size={16} /></button>
            <p>Est. delivery: <b>{order.eta}</b></p>
          </div>
        </section>

        <section className="package-route">
          <div className="package-route-origin"><span><i></i> Mumbai</span><b></b><span>To <i></i> {order.address.split(',')[0]}</span></div>
          <div className="package-route-line"><i /><b><Truck size={14} /></b><span /></div>
        </section>

        <div className="order-request-note">Order request · No online payment</div>

        <section className="package-details-card">
          <div className="package-details-title"><PackageCheck size={16} /><strong>Package details</strong></div>
          <div><span>Ordered from</span><b>{order.supplier}</b></div>
          <div><span>Payment mode</span><b>Order request · No online payment</b></div>
          <div><span>Delivery mode</span><b>Door delivery</b></div>
        </section>

        <section className="package-trip-card">
          <div className="package-details-title"><Truck size={16} /><strong>Trip info</strong><button onClick={() => toast('Trip details opened')}>See more</button></div>
          <div className="package-timeline">
            {timeline.map((item, index) => (
              <article className={item.active ? 'active' : ''} key={item.title}>
                <div className="timeline-node"><i /></div>
                <div className="timeline-copy">
                  <span>{item.location}</span>
                  <strong>{item.title}</strong>
                </div>
                <div className="timeline-time"><strong>{item.time}</strong><span>{item.date}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="package-sender-card">
          <div className="package-details-title"><ShieldCheck size={16} /><strong>Sender details</strong></div>
          <article>
            <div className="sender-avatar">{order.supplier[0]}</div>
            <div><strong>{order.supplier}</strong><span>Verified supplier</span></div>
            <button aria-label="Chat with supplier" onClick={() => navigate('/chat')}><MessageCircle size={17} /></button>
          </article>
        </section>

        <button className="package-support" onClick={() => toast('Support demo opened')}><Headphones size={17} />Support</button>
      </main>
    </div>
  )
}
