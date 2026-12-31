import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import BottomNav from './BottomNav'
import ToastHost from '../shared/ToastHost'

export default function AppShell() {
  const location = useLocation()

  return (
    <div className={`app-shell ${location.pathname === '/chat' ? 'chat-route' : ''} ${location.pathname.startsWith('/buyer/product/') ? 'product-detail-route' : ''}`}>
      <main className="app-main"><Outlet /></main>
      <BottomNav />
      <ToastHost />
    </div>
  )
}
