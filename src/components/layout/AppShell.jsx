import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, Search, Heart, MessageCircle, UserRound, LayoutDashboard, Package, ClipboardList, IndianRupee, BarChart3, Truck } from 'lucide-react'
import { useStore } from '../../store/useStore'
import ToastHost from '../shared/ToastHost'

export default function AppShell() {
  const navigate = useNavigate()
  const location = useLocation()
  const { role, setPendingAction, user } = useStore()
  const buyerItems = [
    { label: 'Home', icon: Home, to: '/buyer' },
    { label: 'Search', icon: Search, to: '/buyer/search' },
    { label: 'Enquiries', icon: MessageCircle, to: '/buyer/enquiries' },
    { label: 'Orders', icon: Truck, to: '/buyer/orders' },
    { label: 'Profile', icon: UserRound, to: '/buyer/profile' },
  ]
  const sellerItems = [
    { label: 'Home', icon: LayoutDashboard, to: '/seller' },
    { label: 'Inventory', icon: Package, to: '/seller/inventory' },
    { label: 'Enquiries', icon: ClipboardList, to: '/seller/enquiries' },
    { label: 'Orders', icon: Truck, to: '/seller/orders' },
    { label: 'Profile', icon: UserRound, to: '/seller/profile' },
  ]
  const items = role === 'seller' ? sellerItems : buyerItems

  const go = (item) => {
    if (!user && item.to !== '/buyer' && item.to !== '/buyer/search') {
      setPendingAction({ path: item.to })
      navigate('/auth')
    } else navigate(item.to)
  }

  return (
    <div className={`app-shell ${location.pathname === '/chat' ? 'chat-route' : ''} ${location.pathname.startsWith('/buyer/product/') ? 'product-detail-route' : ''}`}>
      <main className="app-main"><Outlet /></main>
      <nav className="bottom-nav" aria-label="Primary navigation">
        {items.map(({ label, icon: Icon, to }) => (
          <button key={to} className={location.pathname === to ? 'active' : ''} onClick={() => go({ label, icon: Icon, to })}>
            <Icon size={20} strokeWidth={2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <ToastHost />
    </div>
  )
}
