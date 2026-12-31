import { useLocation, useNavigate } from 'react-router-dom'
import { Calculator, ClipboardList, Home, LayoutDashboard, LogIn, MessageCircle, Package, Search, Settings, ShoppingBag, Store, UserRound, Wrench } from 'lucide-react'
import { normalizeRole, useStore } from '../../store/useStore'

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { role, user } = useStore()

  const navItems = {
    guest: [
      { label: 'Home', icon: Home, to: '/' },
      { label: 'Products', icon: Package, to: '/products' },
      { label: 'Calculator', icon: Calculator, to: '/buyer/calculator' },
      { label: 'Login', icon: LogIn, to: '/auth' },
    ],
    buyer: [
      { label: 'Home', icon: Home, to: '/buyer' },
      { label: 'Products', icon: Package, to: '/products' },
      { label: 'Enquiries', icon: MessageCircle, to: '/buyer/enquiries' },
      { label: 'Orders', icon: ShoppingBag, to: '/buyer/orders' },
      { label: 'Profile', icon: UserRound, to: '/buyer/profile' },
    ],
    seller: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/seller' },
      { label: 'Products', icon: Package, to: '/seller/inventory' },
      { label: 'Clients', icon: ClipboardList, to: '/seller/clients' },
      { label: 'Contacts', icon: MessageCircle, to: '/seller/contacts' },
      { label: 'Profile', icon: UserRound, to: '/seller/profile' },
    ],
    logistics_provider: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/logistics' },
      { label: 'Requests', icon: ClipboardList, to: '/logistics/requests' },
      { label: 'Shipments', icon: Store, to: '/logistics/shipments' },
      { label: 'Chat', icon: MessageCircle, to: '/logistics/chat' },
      { label: 'Profile', icon: UserRound, to: '/logistics/profile' },
    ],
    logistics_company: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/logistics' },
      { label: 'Requests', icon: ClipboardList, to: '/logistics/requests' },
      { label: 'Shipments', icon: Store, to: '/logistics/shipments' },
      { label: 'Chat', icon: MessageCircle, to: '/logistics/chat' },
      { label: 'Profile', icon: UserRound, to: '/logistics/profile' },
    ],
    truck_driver: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/driver' },
      { label: 'Trips', icon: Store, to: '/driver/trips' },
      { label: 'Map', icon: Search, to: '/driver/map' },
      { label: 'Chat', icon: MessageCircle, to: '/driver/chat' },
      { label: 'Profile', icon: UserRound, to: '/driver/profile' },
    ],
    manufacturer: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/manufacturer' },
      { label: 'Orders', icon: ClipboardList, to: '/manufacturer/orders' },
      { label: 'Catalogue', icon: Package, to: '/manufacturer/catalogue' },
      { label: 'Contacts', icon: MessageCircle, to: '/manufacturer/contacts' },
      { label: 'Profile', icon: UserRound, to: '/manufacturer/profile' },
    ],
    contractor: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/contractor' },
      { label: 'Requests', icon: ClipboardList, to: '/contractor/requests' },
      { label: 'Team', icon: UserRound, to: '/contractor/team' },
      { label: 'Contacts', icon: MessageCircle, to: '/contractor/contacts' },
      { label: 'Profile', icon: UserRound, to: '/contractor/profile' },
    ],
    service_provider: [
      { label: 'Dashboard', icon: LayoutDashboard, to: '/provider' },
      { label: 'Services', icon: Wrench, to: '/provider/services' },
      { label: 'Bookings', icon: Store, to: '/provider/bookings' },
      { label: 'Chat', icon: MessageCircle, to: '/provider/chat' },
      { label: 'Profile', icon: Settings, to: '/provider/profile' },
    ],
  }

  const normalizedRole = normalizeRole(role)
  const items = user && normalizedRole ? navItems[normalizedRole] || navItems.guest : navItems.guest

  return (
    <nav className="bottom-nav" aria-label="Primary navigation" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map(({ label, icon: Icon, to }) => {
        const active = location.pathname === to
          || (to === '/' && location.pathname === '/landing')
        return (
          <button key={to} type="button" className={active ? 'active' : ''} onClick={() => navigate(to)}>
            <Icon size={20} strokeWidth={2} />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
