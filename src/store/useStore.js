import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_NOTIFICATIONS = [
  // Buyer
  { id: 'n-b1', type: 'order', title: 'Order confirmed', copy: 'ORD-48271 (Teak Wood Planks) is confirmed and being prepared.', time: '15 min ago', unread: true, path: '/buyer/orders', roles: ['buyer'] },
  { id: 'n-b2', type: 'quote', title: 'New quotation received', copy: 'Greenleaf Timbers sent a quote of ₹1,770/cu ft for your enquiry.', time: '45 min ago', unread: true, path: '/buyer/quotations', roles: ['buyer'] },
  { id: 'n-b3', type: 'trip', title: 'Shipment in transit', copy: 'Your order ORD-48271 is on the way via SwiftWood Logistics.', time: '2 hr ago', unread: false, path: '/buyer/orders', roles: ['buyer'] },

  // Seller
  { id: 'n-s1', type: 'quote', title: 'New buyer enquiry', copy: 'Rahul Mehta requested 50 cu ft of Teak Wood Planks.', time: '10 min ago', unread: true, path: '/seller/enquiries', roles: ['seller'] },
  { id: 'n-s2', type: 'order', title: 'Quotation accepted', copy: 'Apex Interiors accepted your Marine Plywood quotation.', time: '35 min ago', unread: true, path: '/seller/quotations', roles: ['seller'] },
  { id: 'n-s3', type: 'trip', title: 'Pickup scheduled', copy: 'SwiftWood Logistics assigned MH-01-AB-4821 for ORD-48271.', time: '2 hr ago', unread: false, path: '/seller/orders', roles: ['seller'] },

  // Service Provider
  { id: 'n-sp1', type: 'booking', title: 'New booking request', copy: 'Rahul Mehta requested a Carpenter visit slot for 2 Jan.', time: '12 min ago', unread: true, path: '/provider/bookings', roles: ['service_provider'] },
  { id: 'n-sp2', type: 'chat', title: 'Customer enquiry', copy: 'Apex Interiors asked for custom woodwork quotation.', time: '1 hr ago', unread: true, path: '/provider/enquiries', roles: ['service_provider'] },
  { id: 'n-sp3', type: 'system', title: 'Listing active', copy: 'Your Home Visit Carpenter listing is live in Mumbai.', time: 'Yesterday', unread: false, path: '/provider/services', roles: ['service_provider'] },

  // Logistics Company & Logistics Provider
  { id: 'n-l1', type: 'trip', title: 'New nearby tender', copy: 'Teak Wood Planks Haulage (Bhiwandi → Andheri) is open for quotes.', time: '10 min ago', unread: true, path: '/logistics/tenders', roles: ['logistics_company', 'logistics_provider'] },
  { id: 'n-l2', type: 'quote', title: 'Quotation viewed', copy: 'Shree Plywood Hub viewed your quotation LQT-2038 (₹24,000).', time: '25 min ago', unread: true, path: '/logistics/quotations', roles: ['logistics_company', 'logistics_provider'] },
  { id: 'n-l3', type: 'order', title: 'New transport request', copy: 'ORD-48271 needs fleet confirmation and dispatch.', time: '1 hr ago', unread: true, path: '/logistics/requests', roles: ['logistics_company', 'logistics_provider'] },
  { id: 'n-l4', type: 'trip', title: 'Shipment update', copy: 'Amit Patil (MH-01-AB-4821) is en route on ORD-48271.', time: '3 hr ago', unread: false, path: '/logistics/shipments', roles: ['logistics_company', 'logistics_provider'] },

  // Truck Driver
  { id: 'n-d1', type: 'trip', title: 'New trip request', copy: 'Bhiwandi → Andheri East · Teak Planks 4.5T · Payout ₹6,400.', time: '8 min ago', unread: true, path: '/driver', roles: ['truck_driver'] },
  { id: 'n-d2', type: 'trip', title: 'Route updated', copy: 'Navigation ready for Mumbai → Pune (ORD-48271).', time: '40 min ago', unread: true, path: '/driver/map', roles: ['truck_driver'] },
  { id: 'n-d3', type: 'chat', title: 'Message from Fleet Manager', copy: 'Rajesh Deshmukh: Pickup gate pass is ready at Bhiwandi.', time: '2 hr ago', unread: false, path: '/driver/chat', roles: ['truck_driver'] },

  // Manufacturer
  { id: 'n-m1', type: 'order', title: 'Bulk order request', copy: 'A new production request for 120 modular door units needs a quote.', time: '20 min ago', unread: true, path: '/manufacturer/orders', roles: ['manufacturer'] },
  { id: 'n-m2', type: 'quote', title: 'Sample approved', copy: 'Greenleaf Timbers approved your Marine Veneer sample.', time: '1 hr ago', unread: true, path: '/manufacturer/catalogue', roles: ['manufacturer'] },
  { id: 'n-m3', type: 'chat', title: 'Client message', copy: 'Apex Interiors asked about batch dispatch timeline.', time: '3 hr ago', unread: false, path: '/manufacturer/contacts', roles: ['manufacturer'] },

  // Contractor
  { id: 'n-c1', type: 'booking', title: 'Team hiring request', copy: 'A client requested your carpentry & polishing team for Bandra site.', time: '15 min ago', unread: true, path: '/contractor/requests', roles: ['contractor'] },
  { id: 'n-c2', type: 'chat', title: 'Team group message', copy: 'Sunil Polisher: Need 2 more tins of melamine polish by afternoon.', time: '45 min ago', unread: true, path: '/contractor/team', roles: ['contractor'] },
  { id: 'n-c3', type: 'system', title: 'Project milestone', copy: 'Living room primer coat completed by Vikram Painter.', time: '2 hr ago', unread: false, path: '/contractor', roles: ['contractor'] },
]

export const normalizeRole = (role) => {
  if (!role) return null
  if (role === 'service-provider' || role === 'individual_service_provider') return 'service_provider'
  if (role === 'logistics-provider' || role === 'logistics') return 'logistics_provider'
  if (role === 'customer') return 'buyer'
  return role
}

export const useStore = create(persist((set, get) => ({
  language: 'en',
  setLanguage: (language) => set({ language }),
  role: null,
  user: null,
  buyerProfile: {
    photo: '',
    name: 'Rahul Mehta',
    mobile: '9876543210',
    email: 'rahul.mehta@gmail.com',
    buyerType: 'Individual',
    businessName: '',
    gstNumber: '',
    state: 'Maharashtra',
    city: 'Mumbai',
    address: '',
    pincode: '',
  },
  sellerProfile: {
    photo: '',
    logo: '',
    ownerName: 'Arjun Timbers',
    mobile: '9876543210',
    email: 'arjun@arjuntimbers.in',
    companyName: 'Arjun Timbers',
    sellerType: 'Service Provider',
    description: '',
    yearsInBusiness: '',
    gst: '27AABCU9603R1ZM',
    registrationDetails: '',
    documents: [],
    address: 'Andheri East, Mumbai',
    state: 'Maharashtra',
    city: 'Mumbai',
    pincode: '',
    warehouseLocation: '',
    serviceArea: '',
  },
  sellerVerification: 'Pending',
  pendingAction: null,
  sellerType: null,
  serviceListings: [],
  wishlist: [],
  cart: [],
  enquiries: [],
  quotations: [],
  logisticsQuotations: [
    { id: 'LQT-2041', tenderTitle: 'Teak Planks Haulage', client: 'Greenleaf Timbers', route: 'Bhiwandi → Andheri, Mumbai', material: 'Teak Wood Planks · 4.5T', amount: 18500, deliveryDays: '1-2 days', terms: '50% advance, 50% on POD', status: 'Sent', createdAt: '2026-12-30' },
    { id: 'LQT-2038', tenderTitle: 'Marine Plywood Bulk', client: 'Shree Plywood Hub', route: 'Navi Mumbai → Pune', material: 'Marine Plywood · 220 sheets', amount: 24000, deliveryDays: '2 days', terms: 'Net 7 days after delivery', status: 'Viewed', createdAt: '2026-12-29' },
    { id: 'LQT-2032', tenderTitle: 'Oak Doors Express', client: 'Apex Interiors', route: 'Thane → Lower Parel, Mumbai', material: 'Solid Oak Doors · 30 units', amount: 14200, deliveryDays: '1 day', terms: 'Full payment on delivery', status: 'Accepted', createdAt: '2026-12-27' },
    { id: 'LQT-2025', tenderTitle: 'Pinewood Crate Load', client: 'Bharat Timber Co.', route: 'Vashi → Surat', material: 'Pinewood Planks · 8T', amount: 36000, deliveryDays: '2-3 days', terms: '50% advance', status: 'Rejected', createdAt: '2026-12-24' },
    { id: 'LQT-2019', tenderTitle: 'Veneer Sheets Freight', client: 'Royal Woodcraft', route: 'Kalyan → Nashik', material: 'Veneer Sheets · 3T', amount: 19500, deliveryDays: '2 days', terms: 'Standard freight terms', status: 'Expired', createdAt: '2026-12-18' },
  ],
  manufacturerQuotations: [
    { id: 'MQT-3041', tenderTitle: 'Modular Flush Doors Batch', client: 'Apex Interiors', location: 'Lower Parel, Mumbai', spec: 'Teak Veneer Flush Doors · 120 units', amount: 384000, timeline: '10-12 days', terms: '40% advance, 60% on dispatch', status: 'Sent', createdAt: '2026-12-30' },
    { id: 'MQT-3038', tenderTitle: 'Office Workstation Panels', client: 'Greenleaf Commercial', location: 'Andheri East, Mumbai', spec: 'Marine Ply Laminated · 85 sets', amount: 272000, timeline: '14 days', terms: '50% advance, balance on delivery', status: 'Viewed', createdAt: '2026-12-29' },
    { id: 'MQT-3032', tenderTitle: 'Custom Solid Oak Frames', client: 'Royal Woodcraft', location: 'Bandra West, Mumbai', spec: 'Seasoned Oak Door Frames · 45 units', amount: 198000, timeline: '7-9 days', terms: '50% advance', status: 'Accepted', createdAt: '2026-12-26' },
    { id: 'MQT-3025', tenderTitle: 'Hotel Wardrobe Carcasses', client: 'Horizon Hospitality', location: 'Vashi, Navi Mumbai', spec: 'BWR Plywood · 60 units', amount: 420000, timeline: '18 days', terms: '30% advance, 70% Net 15', status: 'Rejected', createdAt: '2026-12-22' },
    { id: 'MQT-3019', tenderTitle: 'Acoustic Wall Slats', client: 'Studio Nine', location: 'Thane West', spec: 'Ash Wood Slats · 500 sq ft', amount: 115000, timeline: '8 days', terms: 'Standard workshop terms', status: 'Expired', createdAt: '2026-12-15' },
  ],
  orders: [
    {
      id: 'ORD-48271',
      product: 'Teak Wood Planks',
      supplier: 'Greenleaf Timbers',
      quantity: '50 cu ft',
      amount: 88500,
      status: 'In transit',
      step: 2,
      eta: 'Thu, 2 Jan',
      address: 'Mumbai, Maharashtra',
    },
  ],
  availabilitySlots: [
    { id: 'slot-demo-1', providerId: 'sp9', date: '2026-12-31', start: '10:00', end: '11:00', status: 'Available', repeatWeekly: false },
    { id: 'slot-demo-2', providerId: 'sp9', date: '2026-12-31', start: '14:00', end: '15:00', status: 'Available', repeatWeekly: false },
  ],
  serviceBookings: [],
  shipments: [
    {
      id: 'SHP-1001', orderId: 'ORD-48271', role: 'In Transit', status: 'In Transit', items: 'Teak Wood Planks - 50 cu ft',
      weight: '2500 kg', pickup: 'Greenleaf Timbers, Mumbai', drop: 'Rahul Mehta, Mumbai',
      pickupDate: '2026-12-31', dropDate: '2027-01-02', charges: 18500, vehicle: 'MH-01-AB-4821',
      driver: 'Amit Patil', company: 'SwiftWood Logistics', companyPhone: '+91 98765 43210',
      position: [19.0760, 72.8777], progress: 55,
    },
  ],
  vehicles: [
    { id: 'veh-1', number: 'MH-01-AB-4821', driver: 'Amit Patil', status: 'Assigned', type: 'Truck 10T' },
  ],
  inventory: [
    { id: 'i1', name: 'Teak Wood Planks', stock: 420, unit: 'cu ft', price: 1850, status: 'In stock' },
    { id: 'i2', name: 'Marine Plywood 710', stock: 80, unit: 'sheets', price: 168, status: 'Low stock' },
  ],
  toasts: [],
  notifications: DEFAULT_NOTIFICATIONS,
  setRole: (role) => set({ role: normalizeRole(role) }),
  setUser: (user) => set({ user }),
  setPendingAction: (action) => set({ pendingAction: action }),
  login: (mobile, role, details = {}) => set((state) => ({
    user: { name: details.name || (role === 'seller' ? state.sellerProfile.ownerName : state.buyerProfile.name), mobile, email: details.email || '', role },
    role: normalizeRole(role),
  })),
  updateBuyerProfile: (patch) => set((state) => ({
    buyerProfile: { ...state.buyerProfile, ...patch },
    user: state.user ? { ...state.user, name: patch.name || state.user.name, mobile: patch.mobile || state.user.mobile, email: patch.email || state.user.email } : state.user,
  })),
  updateSellerProfile: (patch) => set((state) => ({
    sellerProfile: { ...state.sellerProfile, ...patch },
    user: state.user ? { ...state.user, name: patch.ownerName || state.user.name, mobile: patch.mobile || state.user.mobile, email: patch.email || state.user.email } : state.user,
  })),
  setSellerVerification: (sellerVerification) => set({ sellerVerification }),
  deleteAccount: () => set({ user: null, role: null, wishlist: [], cart: [], pendingAction: null }),
  logout: () => set({ user: null, role: null }),
  toggleWishlist: (productId) => set((state) => ({
    wishlist: state.wishlist.includes(productId)
      ? state.wishlist.filter((id) => id !== productId)
      : [...state.wishlist, productId],
  })),
  addToCart: (item) => set((state) => ({
    cart: [...state.cart.filter((cartItem) => cartItem.productId !== item.productId), item],
  })),
  updateCartQuantity: (productId, quantity) => set((state) => ({
    cart: state.cart.map((item) => item.productId === productId
      ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
      : item),
  })),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter((item) => item.productId !== productId),
  })),
  clearCart: () => set({ cart: [] }),
  sendEnquiry: (enquiry) => set((state) => ({
    enquiries: [{ id: `ENQ-${Date.now()}`, status: 'Sent', createdAt: new Date().toISOString(), suppliers: ['Greenleaf Timbers', 'Shree Plywood Hub'], ...enquiry }, ...state.enquiries],
  })),
  sendQuotation: (quotation) => set((state) => ({
    quotations: [{ id: `QT-${Date.now()}`, status: 'Sent', createdAt: new Date().toISOString(), revision: 1, ...quotation }, ...state.quotations],
  })),
  updateQuotation: (id, patch) => set((state) => ({
    quotations: state.quotations.map((q) => q.id === id ? { ...q, ...patch } : q),
  })),
  sendLogisticsQuotation: (quotation) => set((state) => ({
    logisticsQuotations: [{
      id: `LQT-${String(Date.now()).slice(-4)}`,
      status: 'Sent',
      createdAt: new Date().toISOString().slice(0, 10),
      ...quotation,
    }, ...state.logisticsQuotations],
  })),
  updateLogisticsQuotation: (id, patch) => set((state) => ({
    logisticsQuotations: state.logisticsQuotations.map((q) => q.id === id ? { ...q, ...patch } : q),
  })),
  sendManufacturerQuotation: (quotation) => set((state) => ({
    manufacturerQuotations: [{
      id: `MQT-${String(Date.now()).slice(-4)}`,
      status: 'Sent',
      createdAt: new Date().toISOString().slice(0, 10),
      ...quotation,
    }, ...state.manufacturerQuotations],
  })),
  createOrder: (order) => set((state) => ({
    orders: [{
      id: `ORD-${String(Date.now()).slice(-6)}`,
      status: 'Confirmed',
      step: 0,
      eta: '5–7 working days',
      address: 'Mumbai, Maharashtra',
      ...order,
    }, ...state.orders],
  })),
  updateOrder: (id, patch) => set((state) => ({
    orders: state.orders.map((order) => order.id === id ? { ...order, ...patch } : order),
  })),
  updateInventory: (id, patch) => set((state) => ({
    inventory: state.inventory.map((item) => item.id === id ? { ...item, ...patch } : item),
  })),
  removeInventory: (id) => set((state) => ({
    inventory: state.inventory.filter((item) => item.id !== id),
  })),
  addInventory: (item) => set((state) => ({
    inventory: [{ id: `i${Date.now()}`, status: 'In stock', ...item }, ...state.inventory],
  })),
  setSellerType: (sellerType) => set({ sellerType }),
  addAvailabilitySlot: (slot) => set((state) => ({
    availabilitySlots: [...state.availabilitySlots, { id: `slot-${Date.now()}`, status: 'Available', repeatWeekly: false, ...slot }],
  })),
  updateAvailabilitySlot: (id, patch) => set((state) => ({
    availabilitySlots: state.availabilitySlots.map((slot) => slot.id === id ? { ...slot, ...patch } : slot),
  })),
  deleteAvailabilitySlot: (id) => set((state) => ({
    availabilitySlots: state.availabilitySlots.filter((slot) => slot.id !== id),
  })),
  holdServiceSlot: (slotId, booking) => set((state) => ({
    availabilitySlots: state.availabilitySlots.map((slot) => slot.id === slotId ? { ...slot, status: 'Requested' } : slot),
    serviceBookings: [{ id: `BK-${Date.now()}`, status: 'Requested', ...booking }, ...state.serviceBookings],
  })),
  updateServiceBooking: (id, patch) => set((state) => ({
    serviceBookings: state.serviceBookings.map((booking) => booking.id === id ? { ...booking, ...patch } : booking),
  })),
  setSlotStatus: (slotId, status) => set((state) => ({
    availabilitySlots: state.availabilitySlots.map((slot) => slot.id === slotId ? { ...slot, status } : slot),
  })),
  updateShipment: (id, patch) => set((state) => ({
    shipments: state.shipments.map((shipment) => shipment.id === id ? { ...shipment, ...patch } : shipment),
  })),
  assignVehicle: (shipmentId, vehicleId) => set((state) => ({
    shipments: state.shipments.map((shipment) => shipment.id === shipmentId ? { ...shipment, vehicleId, vehicle: state.vehicles.find((vehicle) => vehicle.id === vehicleId)?.number || shipment.vehicle } : shipment),
  })),
  addServiceListing: (listing) => set((state) => ({
    serviceListings: [{
      id: `sl-${Date.now()}`,
      verified: false,
      available: true,
      status: 'Active',
      images: [],
      ...listing,
    }, ...state.serviceListings],
  })),
  updateServiceListing: (id, patch) => set((state) => ({
    serviceListings: state.serviceListings.map((listing) => listing.id === id ? { ...listing, ...patch } : listing),
  })),
  removeServiceListing: (id) => set((state) => ({
    serviceListings: state.serviceListings.filter((listing) => listing.id !== id),
  })),
  toast: (message, tone = 'success') => set((state) => ({
    toasts: [...state.toasts, { id: Date.now(), message, tone }],
  })),
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map((item) => item.id === id ? { ...item, unread: false } : item),
  })),
  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map((item) => ({ ...item, unread: false })),
  })),
}), {
  name: 'woodmart-store',
  onRehydrateStorage: () => (state) => {
    if (state?.role) state.role = normalizeRole(state.role)
    if (state?.user?.role) state.user.role = normalizeRole(state.user.role)
    if (state) {
      const existing = Array.isArray(state.notifications) ? state.notifications : []
      const existingIds = new Set(existing.map((item) => item.id))
      const missing = DEFAULT_NOTIFICATIONS.filter((item) => !existingIds.has(item.id))
      if (missing.length) {
        state.notifications = [...existing.filter((item) => item.id.startsWith('n-')), ...missing]
      }
    }
  },
}))
