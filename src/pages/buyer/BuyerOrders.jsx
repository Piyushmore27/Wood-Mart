import { useMemo, useState } from 'react'
import { ArrowLeft, Box, CheckCircle2, ChevronRight, Copy, Headphones, MapPin, MessageCircle, PackageCheck, Search, ShieldCheck, Star, Truck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { products } from '../../data/mockData'
import { useStore } from '../../store/useStore'

const STATUS_FILTERS = ['All', 'In transit', 'Order request sent', 'Confirmed', 'Delivered']

const ORDER_STEPS = [
  { key: 0, label: 'Order Confirmed', sub: 'Your order request has been received' },
  { key: 1, label: 'Packed & Ready', sub: 'Material inspected & loaded at depot' },
  { key: 2, label: 'In Transit', sub: 'On the way to your delivery address' },
  { key: 3, label: 'Delivered', sub: 'Handed over at site' },
]

export default function BuyerOrders() {
  const navigate = useNavigate()
  const { orders, buyerProfile, toast } = useStore()
  const [selectedId, setSelectedId] = useState(null)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const enrichedOrders = useMemo(() => {
    const base = orders.length ? orders : []
    return base.map((order) => {
      const matched = products.find((p) => p.id === order.productId || p.name === order.product)
      return {
        ...order,
        image: order.image || matched?.image || '',
        step: typeof order.step === 'number' ? order.step : (order.status === 'Delivered' ? 3 : order.status === 'In transit' ? 2 : 0),
      }
    })
  }, [orders])

  const filteredOrders = useMemo(() => {
    return enrichedOrders.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status?.toLowerCase() === statusFilter.toLowerCase()
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || order.product?.toLowerCase().includes(q) || order.id?.toLowerCase().includes(q) || order.supplier?.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [enrichedOrders, statusFilter, query])

  const selectedOrder = enrichedOrders.find((item) => item.id === selectedId)

  const copyOrder = (id) => {
    navigator.clipboard?.writeText(id)
    toast('Order ID copied')
  }

  if (selectedOrder) {
    const currentStep = selectedOrder.step
    return (
      <div className="phone-page package-tracking-page">
        <header className="package-tracking-header">
          <button type="button" onClick={() => setSelectedId(null)} aria-label="Back to orders"><ArrowLeft size={20} /></button>
          <h1>Order Details</h1>
          <button type="button" className="package-scan" aria-label="Copy order ID" onClick={() => copyOrder(selectedOrder.id)}><Copy size={17} /></button>
        </header>

        <main className="package-tracking-content">
          <div className="fk-order-id-bar">
            <span>Order ID: <strong>#{selectedOrder.id}</strong></span>
            <button type="button" onClick={() => copyOrder(selectedOrder.id)}>Copy</button>
          </div>

          <section className="fk-order-product-card">
            <div className="fk-order-thumb">
              {selectedOrder.image ? <img src={selectedOrder.image} alt={selectedOrder.product} /> : <Box size={24} />}
            </div>
            <div className="fk-order-product-info">
              <strong>{selectedOrder.product}</strong>
              <small>{selectedOrder.quantity} · Seller: {selectedOrder.supplier}</small>
              <b>₹{Number(selectedOrder.amount || 0).toLocaleString('en-IN')}</b>
            </div>
          </section>

          <section className="fk-order-tracker-card">
            <div className="package-details-title">
              <Truck size={16} />
              <strong>Order Status · {selectedOrder.status}</strong>
              <button type="button" onClick={() => navigate('/tracking/SHP-1001')}>Track Live</button>
            </div>
            <div className="fk-stepper">
              {ORDER_STEPS.map((st) => {
                const done = st.key <= currentStep
                return (
                  <div className={`fk-step ${done ? 'done' : ''}`} key={st.key}>
                    <div className="fk-step-dot">
                      {done ? <CheckCircle2 size={15} /> : <span />}
                    </div>
                    <div className="fk-step-copy">
                      <strong>{st.label}</strong>
                      <small>{st.sub}</small>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="fk-eta-pill">Estimated Delivery: <strong>{selectedOrder.eta || '5–7 working days'}</strong></div>
          </section>

          <section className="package-details-card">
            <div className="package-details-title"><MapPin size={16} /><strong>Shipping Details</strong></div>
            <div><span>Customer</span><b>{buyerProfile.name}</b></div>
            <div><span>Delivery address</span><b>{selectedOrder.address || 'Bengaluru, Karnataka'}</b></div>
            <div><span>Delivery mode</span><b>Door delivery</b></div>
          </section>

          <section className="package-details-card">
            <div className="package-details-title"><PackageCheck size={16} /><strong>Price Details</strong></div>
            <div><span>Item total</span><b>₹{Number(selectedOrder.amount || 0).toLocaleString('en-IN')}</b></div>
            <div><span>Shipping & handling</span><b>To be confirmed</b></div>
            <div><span>Payment mode</span><b>{selectedOrder.paymentMode || 'Order request · No online payment'}</b></div>
            <div className="fk-price-total"><span>Total Amount</span><b>₹{Number(selectedOrder.amount || 0).toLocaleString('en-IN')}</b></div>
          </section>

          <section className="package-sender-card">
            <div className="package-details-title"><ShieldCheck size={16} /><strong>Seller & Support</strong></div>
            <article>
              <div className="sender-avatar">{selectedOrder.supplier?.[0] || 'W'}</div>
              <div><strong>{selectedOrder.supplier}</strong><span>Verified WoodMart supplier</span></div>
              <button type="button" aria-label="Chat with supplier" onClick={() => navigate(`/chat?name=${encodeURIComponent(selectedOrder.supplier)}`)}><MessageCircle size={17} /></button>
            </article>
          </section>

          <button type="button" className="package-support" onClick={() => toast('Order support ticket raised')}><Headphones size={17} /> Need Help with this Order?</button>
        </main>
      </div>
    )
  }

  return (
    <div className="phone-page logistics-page">
      <header className="package-tracking-header">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back"><ArrowLeft size={20} /></button>
        <h1>My Orders</h1>
        <span />
      </header>

      <main className="page-content">
        <div className="fk-order-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your orders here..."
            aria-label="Search orders"
          />
        </div>

        <div className="filter-chips">
          {STATUS_FILTERS.map((st) => (
            <button key={st} type="button" className={statusFilter === st ? 'active' : ''} onClick={() => setStatusFilter(st)}>
              {st}
            </button>
          ))}
        </div>

        {filteredOrders.length ? (
          <div className="fk-orders-list">
            {filteredOrders.map((order) => {
              const isDelivered = order.status === 'Delivered'
              return (
                <button type="button" className="fk-order-row" key={order.id} onClick={() => setSelectedId(order.id)}>
                  <div className="fk-order-thumb">
                    {order.image ? <img src={order.image} alt={order.product} /> : <Box size={22} />}
                  </div>
                  <div className="fk-order-row-body">
                    <span className={`fk-order-status ${isDelivered ? 'delivered' : ''}`}>
                      <i /> {order.status} · {order.eta}
                    </span>
                    <strong>{order.product}</strong>
                    <small>{order.quantity} · {order.supplier}</small>
                    <div className="fk-order-row-foot">
                      <b>₹{Number(order.amount || 0).toLocaleString('en-IN')}</b>
                      <span><Star size={11} fill="currentColor" /> #{order.id}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="fk-order-chevron" />
                </button>
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <Box size={30} />
            <h3>No orders found</h3>
            <p>{query || statusFilter !== 'All' ? 'Try clearing your search or status filter.' : 'Placed orders and accepted quotations will appear here.'}</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/products')}>Browse Products</button>
          </div>
        )}
      </main>
    </div>
  )
}
