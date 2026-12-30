import { useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight, Bell, Menu, Plus, WalletCards, Package, IndianRupee, Boxes, ChevronRight } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function SellerDashboard() {
  const navigate = useNavigate()
  const { enquiries, inventory } = useStore()
  const pageRef = useRef(null)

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
        <button className="seller-notification" aria-label="Notifications" onClick={() => navigate('/seller/profile')}>
          <Bell size={19} />
          <i />
        </button>
      </header>

      <main className="seller-dashboard-content">
        <section className="seller-summary-grid seller-dashboard-animate">
          <article className="seller-summary-card">
            <div className="seller-summary-label"><i><WalletCards size={16} /></i><span>Total Balance</span></div>
            <strong>Ã¢â€šÂ¹2.8L</strong>
            <div className="seller-summary-change"><span className="positive"><ArrowUpRight size={12} />5.1%</span><small>from last month</small></div>
          </article>
          <article className="seller-summary-card">
            <div className="seller-summary-label"><i><IndianRupee size={16} /></i><span>Total Investment</span></div>
            <strong>Ã¢â€šÂ¹64,000</strong>
            <div className="seller-summary-change"><span className="positive"><ArrowUpRight size={12} />5.1%</span><small>from last month</small></div>
          </article>
        </section>

        <article className="seller-summary-card seller-return-card seller-dashboard-animate">
          <div className="seller-summary-label"><i><Package size={16} /></i><span>Total Returns</span></div>
          <strong>Ã¢â€šÂ¹12,300</strong>
          <div className="seller-summary-change"><span className="negative"><ArrowDownRight size={12} />15.5%</span><small>from last month</small></div>
        </article>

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
              <div><strong>Monthly Revenue</strong><span>Ã¢â€šÂ¹1,75,000 <small>/ Ã¢â€šÂ¹2,50,000</small></span></div>
              <b>65%</b>
            </article>
            <article>
              <i><Boxes size={16} /></i>
              <div><strong>Inventory Target</strong><span>Ã¢â€šÂ¹6,50,000 <small>/ Ã¢â€šÂ¹12,00,000</small></span></div>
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
