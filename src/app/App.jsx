import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Splash from '../pages/common/Splash'
import Landing from '../pages/common/Landing'
import Auth from '../pages/common/Auth'
import AppShell from '../components/layout/AppShell'
import { useStore } from '../store/useStore'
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

function ProtectedRoute({ role, children, allowPending = false }) {
  const { user, role: currentRole, sellerVerification } = useStore()
  if (!user || currentRole !== role) return <Navigate to="/auth" replace />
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
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route element={<AppShell />}>
          <Route path="/buyer" element={<RouteTransition><BuyerHome /></RouteTransition>} />
          <Route path="/buyer/search" element={<RouteTransition><SearchPage /></RouteTransition>} />
          <Route path="/buyer/product/:id" element={<RouteTransition><ProductDetail /></RouteTransition>} />
          <Route path="/buyer/wishlist" element={<ProtectedRoute role="buyer"><RouteTransition><Wishlist /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/cart" element={<ProtectedRoute role="buyer"><RouteTransition><Cart /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/enquiries" element={<ProtectedRoute role="buyer"><RouteTransition><Enquiries /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/quotations" element={<ProtectedRoute role="buyer"><RouteTransition><Quotations /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/suppliers" element={<RouteTransition><Suppliers /></RouteTransition>} />
          <Route path="/buyer/services/:categoryId" element={<RouteTransition><ServiceCategory /></RouteTransition>} />
          <Route path="/buyer/services/provider/:providerId" element={<RouteTransition><ServiceDetail /></RouteTransition>} />
          <Route path="/buyer/services/enquiry/:providerId" element={<RouteTransition><ServiceEnquiry /></RouteTransition>} />
          <Route path="/buyer/calculator" element={<ProtectedRoute role="buyer"><RouteTransition><Calculator /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/profile" element={<ProtectedRoute role="buyer"><RouteTransition><BuyerProfile /></RouteTransition></ProtectedRoute>} />
          <Route path="/buyer/orders" element={<ProtectedRoute role="buyer"><RouteTransition><BuyerOrders /></RouteTransition></ProtectedRoute>} />
          <Route path="/chat" element={<RouteTransition><ChatPage /></RouteTransition>} />

          <Route path="/seller" element={<ProtectedRoute role="seller"><RouteTransition><SellerDashboard /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/inventory" element={<ProtectedRoute role="seller"><RouteTransition><Inventory /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/enquiries" element={<ProtectedRoute role="seller"><RouteTransition><SellerEnquiries /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/quotations" element={<ProtectedRoute role="seller"><RouteTransition><SellerQuotations /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/analytics" element={<ProtectedRoute role="seller"><RouteTransition><SellerAnalytics /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/profile" element={<ProtectedRoute role="seller" allowPending><RouteTransition><SellerProfile /></RouteTransition></ProtectedRoute>} />
          <Route path="/seller/orders" element={<ProtectedRoute role="seller"><RouteTransition><SellerOrders /></RouteTransition></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/landing" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
