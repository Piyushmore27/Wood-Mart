// WoodMart demo data update. Place next to mockData.js (src/data/).
import { serviceCategories as baseServices, serviceProviders as baseProviders } from './mockData'
import teakPlanksImage from '../assets/teak-wood-planks.png'

const img = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

const newServices = [
  { id: 'wood-supply', name: 'Wood Supply', icon: '🪵', image: teakPlanksImage, description: 'Timber, plywood and raw wood in bulk.', featured: true, cta: 'Enquire Now', bookingType: 'enquiry' },
  { id: 'team-hiring', name: 'Team Hiring', icon: '👷', image: img('photo-1504148455328-c376907d081c'), description: 'Hire skilled carpentry teams for your project.', featured: true, cta: 'Hire Team', bookingType: 'enquiry' },
  { id: 'home-carpenter', name: 'Home Visit Carpenter', icon: '🏠', image: img('photo-1615874694520-474822394e73'), description: 'Book a slot, chat, call and pay.', featured: true, cta: 'Book Slot', bookingType: 'slot' },
]

const overrides = {
  'custom-manufacturing': { name: 'Bulk Manufacturing', featured: true },
  'transport-logistics': { name: 'Material Transport', featured: true },
}

export const serviceCategories = [
  ...newServices,
  ...baseServices.map((s) => ({ featured: false, cta: 'Enquire Now', bookingType: 'enquiry', ...s, ...overrides[s.id] })),
].sort((a, b) => Number(b.featured) - Number(a.featured))

const provider = (id, name, categoryId, city, location, rate, rateUnit, description, photo) => ({
  id, name, categoryId, city, location, rate, rateUnit, description,
  rating: 4.7, reviews: 32, verified: true, available: true,
  serviceArea: `${city} and nearby areas`, images: [img(photo, 900)],
})

export const serviceProviders = [
  ...baseProviders,
  provider('sp7', 'Bangalore Timber Depot', 'wood-supply', 'Bengaluru', 'Peenya, Bengaluru', 1600, 'per CFT', 'Bulk timber and plywood supply.', 'photo-1531914149726-4c0ca0e1a8b9'),
  provider('sp8', 'SkillCraft Carpentry Team', 'team-hiring', 'Bengaluru', 'Whitefield, Bengaluru', 6500, 'per day', 'Team of carpenters for sites and interiors.', 'photo-1504148455328-c376907d081c'),
  provider('sp9', 'HomeFix Carpenters', 'home-carpenter', 'Bengaluru', 'Indiranagar, Bengaluru', 299, 'per visit', 'Repairs, fittings and small woodwork at home.', 'photo-1615874694520-474822394e73'),
].map((p) => ({ ...p, verificationStatus: p.verified ? 'verified' : 'pending' }))

export const timeSlots = ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM']

export const accountTypes = [
  { id: 'buyer', label: 'Buyer', needsVerification: false },
  { id: 'seller', label: 'Seller', needsVerification: true },
  { id: 'logistics-provider', label: 'Logistics Provider', needsVerification: true },
  { id: 'service-provider', label: 'Service Provider', needsVerification: true },
]

export const demoOtp = '123456'

export const demoUsers = [
  { id: 'u1', role: 'buyer', name: 'Demo Buyer', mobile: '9000000001', email: 'buyer@example.com', password: 'Demo@123', city: 'Bengaluru', verificationStatus: 'not-required' },
  { id: 'u2', role: 'seller', name: 'Demo Seller', mobile: '9000000002', email: 'seller@example.com', password: 'Demo@123', city: 'Mumbai', businessName: 'Demo Timbers', verificationStatus: 'verified' },
  { id: 'u3', role: 'service-provider', name: 'Demo Carpenter', mobile: '9000000003', email: 'carpenter@example.com', password: 'Demo@123', city: 'Bengaluru', serviceId: 'home-carpenter', verificationStatus: 'pending' },
]
