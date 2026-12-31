import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const normalizeRole = (role) => {
  if (!role) return null
  if (role === 'service-provider' || role === 'individual_service_provider') return 'service_provider'
  if (role === 'logistics-provider' || role === 'logistics') return 'logistics_provider'
  if (role === 'customer') return 'buyer'
  return role
}

export const useStore = create(persist((set, get) => ({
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
  notifications: [
    { id: 'n1', title: 'New transport request', copy: 'A new shipment needs a quote.', time: '10 min ago', unread: true, path: '/logistics/requests', roles: ['logistics_provider', 'seller'] },
    { id: 'n2', title: 'Order confirmed', copy: 'ORD-48271 is confirmed.', time: '35 min ago', unread: true, path: '/buyer/orders', roles: ['buyer', 'seller'] },
    { id: 'n3', title: 'New booking request', copy: 'Rahul Mehta requested a service slot.', time: '1 hr ago', unread: true, path: '/provider/bookings', roles: ['service_provider'] },
    { id: 'n4', title: 'Shipment update', copy: 'Your shipment is in transit.', time: '2 hr ago', unread: false, path: '/buyer/orders', roles: ['buyer', 'seller', 'logistics_provider'] },
    { id: 'n5', title: 'New fleet assignment', copy: 'A shipment is ready for your driver.', time: '20 min ago', unread: true, path: '/logistics/shipments', roles: ['logistics_company', 'truck_driver'] },
    { id: 'n6', title: 'Bulk order request', copy: 'A new production request needs a quotation.', time: '45 min ago', unread: true, path: '/manufacturer/orders', roles: ['manufacturer'] },
    { id: 'n7', title: 'Team hiring request', copy: 'A client requested your team.', time: '1 hr ago', unread: true, path: '/contractor/requests', roles: ['contractor'] },
  ],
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
  },
}))
