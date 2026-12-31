import { useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight, Bell, Menu, Plus, WalletCards, Package, IndianRupee, Boxes, ChevronRight, Truck } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const PIE_COLORS = ['#8C021C', '#2E6F40', '#C87A2B', '#4A6FA5', '#8E6C88']

export default function SellerDashboard() {
  const navigate = useNavigate()
  const { enquiries, inventory, notifications, orders } = useStore()
  const unreadCount = notifications.filter((item) => item.unread && item.roles?.includes('seller')).length
  const pageRef = useRef(null)
  const [salesFilter, setSalesFilter] = useState('Month')

  const mostPurchasedData = [
    { name: 'Teak Wood Planks', value: 185 + orders.filter((o) => o.product?.includes('Teak')).length * 15 },
    { name: 'Marine Plywood 710', value: 120 + orders.filter((o) => o.product?.includes('Plywood')).length * 15 },
    { name: 'Solid Oak Doors', value: 78 + orders.filter((o) => o.product?.includes('Oak')).length * 10 },
    { name: 'Pinewood Crates', value: 52 },
  ]
  const totalPurchased = mostPurchasedData.reduce((sum, item) => sum + item.value, 0)
  const salesData = salesFilter === 'Week'
    ? [{ name: 'Mon', sales: 12 }, { name: 'Tue', sales: 18 }, { name: 'Wed', sales: 15 }, { name: 'Thu', sales: 26 }, { name: 'Fri', sales: 31 }, { name: 'Sat', sales: 28 }, { name: 'Sun', sales: 36 }]
    : salesFilter === 'Year'
      ? [{ name: 'Jan', sales: 42 }, { name: 'Mar', sales: 58 }, { name: 'Jun', sales: 72 }, { name: 'Sep', sales: 68 }, { name: 'Dec', sales: 88 }]
      : [{ name: 'W1', sales: 28 }, { name: 'W2', sales: 42 }, { name: 'W3', sales: 36 }, { name: 'W4', sales: 54 }]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(
      pageRef.current?.querySelectorAll('.seller-dashboard-animate'),
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.055, duration: 0.38, ease: 'power2.out' },
    )
  }, [])

  return (
    <div className="phone-page seller-dashboard" ref={pageRef}>
      <header className="seller-dashboard-header">
        <button aria-label="Open menu"><Menu size={20} /></button>
        <strong>Hello, Arjun</strong>
        <button className="seller-notification" aria-label="Notifications" onClick={() => navigate('/notifications')}>
          <Bell size={19} />
          {unreadCount > 0 && <b>{unreadCount}</b>}
        </button>
      </header>

      <main className="seller-dashboard-content">
        <section className="seller-summary-grid seller-dashboard-animate">
          <article className="seller-summary-card">
            <div className="seller-summary-label"><i><WalletCards size={16} /></i><span>Total Balance</span></div>
            <strong>2.8L</strong>
            <div className="seller-summary-change"><span className="positive"><ArrowUpRight size={12} />5.1%</span><small>from last month</small></div>
          </article>
          <article className="seller-summary-card">
            <div className="seller-summary-label"><i><IndianRupee size={16} /></i><span>Total Investment</span></div>
            <strong>64,000</strong>
            <div className="seller-summary-change"><span className="positive"><ArrowUpRight size={12} />5.1%</span><small>from last month</small></div>
          </article>
        </section>

        <article className="seller-summary-card seller-return-card seller-dashboard-animate">
          <div className="seller-summary-label"><i><Package size={16} /></i><span>Total Returns</span></div>
          <strong>12,300</strong>
          <div className="seller-summary-change"><span className="negative"><ArrowDownRight size={12} />15.5%</span><small>from last month</small></div>
        </article>

        <section className="seller-metrics seller-dashboard-animate">
          <article><span>Total sales</span><strong>₹2.8L</strong></article>
          <article><span>Units sold</span><strong>420</strong></article>
          <article><span>Orders</span><strong>{useStore.getState().orders.length}</strong></article>
          <article><span>Pending enquiries</span><strong>{enquiries.length}</strong></article>
        </section>

        <button className="seller-logistics-card seller-dashboard-animate" onClick={() => navigate('/seller/logistics')}>
          <i><Truck size={18} /></i>
          <span><strong>Logistics</strong><small>Track shipments and logistics partners</small></span>
          <ChevronRight size={17} />
        </button>

        <section className="seller-chart-card seller-dashboard-animate">
          <div className="seller-section-heading">
            <h2>Products sold</h2>
            <div className="seller-chart-filter">
              {['Week', 'Month', 'Year'].map((filter) => <button key={filter} className={salesFilter === filter ? 'active' : ''} onClick={() => setSalesFilter(filter)}>{filter}</button>)}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={salesData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="sales" stroke="#8C021C" strokeWidth={3} /></LineChart>
          </ResponsiveContainer>
          <div className="seller-top-products">
            {inventory.slice(0, 3).map((item) => <article key={item.id}><strong>{item.name}</strong><span>{item.stock} stock · 84 sold</span></article>)}
          </div>
        </section>

        <section className="seller-chart-card seller-dashboard-animate">
          <div className="seller-section-heading">
            <h2>Most purchased products</h2>
            <button type="button" onClick={() => navigate('/seller/analytics')}>Analytics</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '140px minmax(0, 1fr)', alignItems: 'center', gap: 10 }}>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={mostPurchasedData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={32} outerRadius={58} paddingAngle={2}>
                  {mostPurchasedData.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {mostPurchasedData.map((item, idx) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, fontSize: 10 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#27231f', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <i style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[idx % PIE_COLORS.length], flexShrink: 0 }} />
                    {item.name}
                  </span>
                  <strong style={{ color: '#8C021C', flexShrink: 0 }}>{Math.round((item.value / totalPurchased) * 100)}%</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="seller-allocation-card seller-dashboard-animate">
          <div className="seller-section-heading">
            <h2>Inventory Allocation</h2>
            <button onClick={() => navigate('/seller/inventory')}>See all</button>
          </div>
          <div className="seller-allocation-body">
            <div className="seller-donut"><div><span>Total</span><strong>{inventory.length * 124 + 54}</strong></div></div>
            <div className="seller-allocation-list">
              <div><i className="stock" /><span>Timber</span><strong>45%</strong></div>
              <div><i className="plywood" /><span>Plywood</span><strong>25%</strong></div>
              <div><i className="panels" /><span>Panels</span><strong>18%</strong></div>
              <div><i className="hardware" /><span>Hardware</span><strong>12%</strong></div>
            </div>
          </div>
        </section>

        <section className="seller-goals-card seller-dashboard-animate">
          <div className="seller-section-heading">
            <h2>Sales Goals</h2>
            <button className="seller-add-goal" aria-label="Add sales goal" onClick={() => navigate('/seller/analytics')}><Plus size={18} /></button>
          </div>
          <div className="seller-goals-list">
            <article>
              <i><IndianRupee size={16} /></i>
              <div><strong>Monthly Revenue</strong><span>1,75,000 <small>2,50,000</small></span></div>
              <b>65%</b>
            </article>
            <article>
              <i><Boxes size={16} /></i>
              <div><strong>Inventory Target</strong><span>6,50,000 <small>12,00,000</small></span></div>
              <b>48%</b>
            </article>
            <article>
              <i><WalletCards size={16} /></i>
              <div><strong>Buyer Leads</strong><span>{enquiries.length || 48} <small>/ 100 leads</small></span></div>
              <b>30%</b>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}
