import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Landing from '../pages/common/Landing'
import Auth from '../pages/common/Auth'
import AppShell from '../components/layout/AppShell'
import PublicShell from '../components/layout/PublicShell'
import { normalizeRole, useStore } from '../store/useStore'
import BuyerHome from '../pages/buyer/BuyerHome'
import SearchPage from '../pages/buyer/SearchPage'
import ProductDetail from '../pages/buyer/ProductDetail'
import Wishlist from '../pages/buyer/Wishlist'
import Cart from '../pages/buyer/Cart'
import Enquiries from '../pages/buyer/Enquiries'
import Quotations from '../pages/buyer/Quotations'
import Suppliers from '../pages/buyer/Suppliers'
import Calculator from '../pages/buyer/Calculator'
import BuyerProfile from '../pages/buyer/BuyerProfile'
import SellerDashboard from '../pages/seller/SellerDashboard'
import Inventory from '../pages/seller/Inventory'
import SellerEnquiries from '../pages/seller/SellerEnquiries'
import SellerQuotations from '../pages/seller/SellerQuotations'
import SellerAnalytics from '../pages/seller/SellerAnalytics'
import SellerProfile from '../pages/seller/SellerProfile'
import BuyerOrders from '../pages/buyer/BuyerOrders'
import SellerOrders from '../pages/seller/SellerOrders'
import ChatPage from '../pages/common/ChatPage'
import ServiceCategory from '../pages/buyer/ServiceCategory'
import ServiceDetail from '../pages/buyer/ServiceDetail'
import ServiceEnquiry from '../pages/buyer/ServiceEnquiry'
import Register from '../pages/common/Register'
import Products from '../pages/common/Products'
import Splash from '../pages/common/Splash'
import ProviderPage from '../pages/provider/ProviderPage'
import LogisticsPage from '../pages/logistics/LogisticsPage'
import SellerWorkspace from '../pages/seller/SellerWorkspace'
import TrackingPage from '../pages/common/TrackingPage'
import Notifications from '../pages/common/Notifications'
import RoleWorkspace from '../pages/common/RoleWorkspace'
import DriverPage from '../pages/common/DriverPage'
import LanguageManager from '../components/shared/LanguageManager'

function ProtectedRoute({ role, children, allowPending = false }) {
  const { user, role: currentRole, sellerVerification } = useStore()
  const normalizedRole = normalizeRole(currentRole)
  if (!user) return <Navigate to="/auth" replace />
  if (role && (Array.isArray(role) ? !role.includes(normalizedRole) : normalizedRole !== role)) return <Navigate to="/" replace />
  if (role === 'seller' && !allowPending && sellerVerification !== 'Approved') {
    return <Navigate to="/auth?verification=pending" replace />
  }
  return children
}

function RouteTransition({ children }) {
  const location = useLocation()
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <motion.div
      key={location.pathname}
      initial={reducedMotion ? false : { opacity: 0, x: 12 }}
      animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, x: -12 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const { user, role } = useStore()
  const normalizedRole = normalizeRole(role)

  useEffect(() => {
    // The splash lives only at the App root, so route changes never remount it.
  }, [])

  if (showSplash) {
    return (
      <BrowserRouter>
        <Splash onComplete={() => {
          setShowSplash(false)
          const destination = user && normalizedRole
            ? normalizedRole === 'seller' ? '/seller'
              : normalizedRole === 'service_provider' ? '/provider'
              : normalizedRole === 'logistics_provider' ? '/logistics'
              : normalizedRole === 'logistics_company' ? '/logistics'
              : normalizedRole === 'truck_driver' ? '/driver'
              : normalizedRole === 'manufacturer' ? '/manufacturer'
              : normalizedRole === 'contractor' ? '/contractor'
              : '/buyer'
            : '/'
          window.history.replaceState({}, '', destination)
          window.dispatchEvent(new PopStateEvent('popstate'))
        }} />
      </BrowserRouter>
    )
  }

  return (
    <BrowserRouter>
      <LanguageManager />
      <Routes>
        <Route element={<PublicShell />}>
          <Route path="/" element={<RouteTransition><Landing /></RouteTransition>} />
          <Route path="/landing" element={<Navigate to="/" replace />} />
          <Route path="/products" element={<RouteTransition><Products /></RouteTransition>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<AppShell />}>
          <Route path="/buyer" element={<RouteTransition><BuyerHome /></RouteTransition>} />
          <Route path="/buyer/search" element={<RouteTransition><SearchPage /></RouteTransition>} />
          <Route path="/buyer/product/:id" element={<RouteTransition><ProductDetail /></RouteTransition>} />
          <Route path="/buyer/wishlist" element={<ProtectedRoute role="buyer"><RouteTransition><Wishlist /></RouteTransition></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><RouteTransition><Cart /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/cart" element={<ProtectedRoute><RouteTransition><Cart /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/enquiries" element={<ProtectedRoute role="buyer"><RouteTransition><Enquiries /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/quotations" element={<ProtectedRoute role="buyer"><RouteTransition><Quotations /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/suppliers" element={<RouteTransition><Suppliers /></RouteTransition>} />
          <Route path="/buyer/services/:categoryId" element={<RouteTransition><ServiceCategory /></RouteTransition>} />
          <Route path="/buyer/services/provider/:providerId" element={<RouteTransition><ServiceDetail /></RouteTransition>} />
          <Route path="/buyer/services/enquiry/:providerId" element={<RouteTransition><ServiceEnquiry /></RouteTransition>} />
          <Route path="/buyer/calculator" element={<RouteTransition><Calculator /></RouteTransition>} />
          <Route path="/buyer/profile" element={<ProtectedRoute role="buyer"><RouteTransition><BuyerProfile /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/orders" element={<ProtectedRoute role="buyer"><RouteTransition><BuyerOrders /></RouteTransition></ProtectedRoute>} />
          <Route path="/chat" element={<RouteTransition><ChatPage /></RouteTransition>} />
          <Route path="/notifications" element={<RouteTransition><Notifications /></RouteTransition>} />

          <Route path="/seller" element={<ProtectedRoute role="seller"><RouteTransition><SellerDashboard /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/inventory" element={<ProtectedRoute role="seller"><RouteTransition><Inventory /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/enquiries" element={<ProtectedRoute role="seller"><RouteTransition><SellerEnquiries /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/quotations" element={<ProtectedRoute role="seller"><RouteTransition><SellerQuotations /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/analytics" element={<ProtectedRoute role="seller"><RouteTransition><SellerAnalytics /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/profile" element={<ProtectedRoute role="seller" allowPending><RouteTransition><SellerProfile /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/orders" element={<ProtectedRoute role="seller"><RouteTransition><SellerOrders /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/clients" element={<ProtectedRoute role="seller"><RouteTransition><SellerWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/contacts" element={<ProtectedRoute role="seller"><RouteTransition><SellerWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/chat" element={<Navigate to="/seller/contacts" replace />} />
          <Route path="/seller/logistics" element={<ProtectedRoute role="seller"><RouteTransition><SellerWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/profile" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/requests" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/shipments" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/tenders" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/quotations" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/logistics/chat" element={<ProtectedRoute role={['logistics_provider','logistics_company']}><RouteTransition><LogisticsPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/driver" element={<ProtectedRoute role="truck_driver"><RouteTransition><DriverPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/driver/trips" element={<ProtectedRoute role="truck_driver"><RouteTransition><DriverPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/driver/map" element={<ProtectedRoute role="truck_driver"><RouteTransition><DriverPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/driver/chat" element={<ProtectedRoute role="truck_driver"><RouteTransition><DriverPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/driver/profile" element={<ProtectedRoute role="truck_driver"><RouteTransition><DriverPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/orders" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/catalogue" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/tenders" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/quotations" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/contacts" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/manufacturer/profile" element={<ProtectedRoute role="manufacturer"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/contractor" element={<ProtectedRoute role="contractor"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/contractor/requests" element={<ProtectedRoute role="contractor"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/contractor/team" element={<ProtectedRoute role="contractor"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/contractor/contacts" element={<ProtectedRoute role="contractor"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/contractor/profile" element={<ProtectedRoute role="contractor"><RouteTransition><RoleWorkspace /></RouteTransition></ProtectedRoute>} />
          <Route path="/tracking/:id" element={<RouteTransition><TrackingPage /></RouteTransition>} />
          <Route path="/provider" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/provider/services" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/provider/bookings" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/provider/chat" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/provider/enquiries" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
          <Route path="/provider/profile" element={<ProtectedRoute role="service_provider"><RouteTransition><ProviderPage /></RouteTransition></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/landing" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
