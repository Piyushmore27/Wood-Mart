import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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
  inventory: [
    { id: 'i1', name: 'Teak Wood Planks', stock: 420, unit: 'cu ft', price: 1850, status: 'In stock' },
    { id: 'i2', name: 'Marine Plywood 710', stock: 80, unit: 'sheets', price: 168, status: 'Low stock' },
  ],
  toasts: [],
  setRole: (role) => set({ role }),
  setUser: (user) => set({ user }),
  setPendingAction: (action) => set({ pendingAction: action }),
  login: (mobile, role, details = {}) => set((state) => ({
    user: { name: details.name || (role === 'seller' ? state.sellerProfile.ownerName : state.buyerProfile.name), mobile, email: details.email || '', role },
    role,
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
}), { name: 'woodmart-store' }))
