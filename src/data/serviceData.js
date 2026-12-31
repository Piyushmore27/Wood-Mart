// WoodMart demo data update. Place next to mockData.js (src/data/).
import { serviceCategories as baseServices, serviceProviders as baseProviders } from './mockData'
import teakPlanksImage from '../assets/teak-wood-planks.png'
import marinePlywoodImage from '../assets/marine-grade-plywood.png'
import sawmillImage from '../assets/sawmill-processing.png'
import oakDoorImage from '../assets/solid-oak-door.png'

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

const provider = (id, name, categoryId, city, location, rate, rateUnit, description, photo, rating = 4.7, reviews = 32) => ({
  id,
  name,
  categoryId,
  city,
  location,
  rate,
  rateUnit,
  description,
  rating,
  reviews,
  verified: true,
  available: true,
  serviceArea: `${city} and nearby areas`,
  images: [photo.startsWith('photo-') ? img(photo, 900) : photo],
})

export const serviceProviders = [
  ...baseProviders,
  // Wood Supply (Bengaluru)
  provider('sp7', 'Bangalore Timber Depot', 'wood-supply', 'Bengaluru', 'Peenya Industrial Area, Bengaluru', 1600, 'per CFT', 'Bulk Burma teak, sal wood and marine plywood supply across Bengaluru.', teakPlanksImage, 4.8, 64),
  provider('sp10', 'Nandi Hills Ply & Veneers', 'wood-supply', 'Bengaluru', 'Yelahanka New Town, Bengaluru', 1450, 'per CFT', 'Wholesale BWR 710 plywood, blockboards and natural veneers for interiors.', marinePlywoodImage, 4.7, 48),
  provider('sp11', 'Kaveri Hardwood Traders', 'wood-supply', 'Bengaluru', 'Mysore Road Timber Yard, Bengaluru', 1720, 'per CFT', 'Seasoned rosewood, honne and teak logs ready for commercial orders.', 'photo-1542601906990-b4d3fb778b09', 4.9, 91),

  // Team Hiring (Bengaluru)
  provider('sp8', 'SkillCraft Carpentry Team', 'team-hiring', 'Bengaluru', 'Whitefield, Bengaluru', 6500, 'per day', 'Team of 8 skilled carpenters for residential & commercial interior sites.', 'photo-1504148455328-c376907d081c', 4.8, 54),
  provider('sp12', 'Deccan Woodwork Crew', 'team-hiring', 'Bengaluru', 'HSR Layout, Bengaluru', 7200, 'per day', 'Full modular kitchen, wardrobe & false ceiling installation crew.', 'photo-1589939705384-5185137a7f0f', 4.7, 39),
  provider('sp13', 'Bengaluru Joinery Guild', 'team-hiring', 'Bengaluru', 'Jayanagar 4th Block, Bengaluru', 5800, 'per day', 'Experienced frame fitters, polishers and finishing carpenters.', 'photo-1581092160607-ee22621dd758', 4.6, 27),

  // Home Visit Carpenter (Bengaluru)
  provider('sp9', 'HomeFix Carpenters', 'home-carpenter', 'Bengaluru', 'Indiranagar, Bengaluru', 299, 'per visit', 'Door alignment, hinge repairs, modular fittings and home woodwork.', 'photo-1615874694520-474822394e73', 4.8, 76),
  provider('sp14', 'Koramangala WoodCare', 'home-carpenter', 'Bengaluru', 'Koramangala 6th Block, Bengaluru', 349, 'per visit', 'Same-day carpenter visits for wardrobe, bed and cabinet repairs.', 'photo-1556909114-f6e7ad7d3136', 4.7, 43),

  // Sawmill & Processing (Bengaluru)
  provider('sp15', 'Peenya Precision Sawmill', 'sawmill-processing', 'Bengaluru', 'Peenya 2nd Stage, Bengaluru', 195, 'per CFT', 'Automated log sawing, kiln seasoning and four-side planing.', sawmillImage, 4.8, 52),

  // Bulk Manufacturing (Bengaluru)
  provider('sp16', 'Bommasandra Modular Works', 'custom-manufacturing', 'Bengaluru', 'Bommasandra Industrial Area, Bengaluru', 950, 'per sq ft', 'CNC-cut modular shutters, solid oak doors and office workstations.', oakDoorImage, 4.9, 68),

  // Interior & Woodwork (Bengaluru)
  provider('sp17', 'Malleshwaram Heritage Interiors', 'interior-woodwork', 'Bengaluru', 'Malleshwaram, Bengaluru', 1250, 'per sq ft', 'Bespoke teakwood paneling, pooja rooms and living room woodwork.', 'photo-1618221195710-dd6b41faaea6', 4.8, 41),

  // Logging & Cutting (Bengaluru)
  provider('sp18', 'Hebbal Timber Felling & Sizing', 'logging-cutting', 'Bengaluru', 'Hebbal, Bengaluru', 220, 'per CFT', 'Licensed tree felling, log sizing and site clearance in Bengaluru.', 'photo-1448375240586-882707db888b', 4.6, 29),

  // Material Transport (Bengaluru)
  provider('sp19', 'Namma Timber Logistics', 'transport-logistics', 'Bengaluru', 'Electronic City, Bengaluru', 45, 'per km', '10T & 16T flatbed trucks for safe timber and plywood transport.', 'photo-1601584115197-04ecc0da31d7', 4.7, 58),

  // Wood Waste & Recycling (Bengaluru)
  provider('sp20', 'GreenCycle Wood Briquettes', 'wood-recycling', 'Bengaluru', 'Rajajinagar Industrial Estate, Bengaluru', 350, 'per ton', 'Sawdust collection, pallet recycling and biomass briquette processing.', 'photo-1532996122724-e3c354a0b15b', 4.7, 24),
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
  { id: 'u1', role: 'buyer', name: 'Rohan Gowda', mobile: '9000000001', email: 'rohan.gowda@example.com', password: 'Demo@123', city: 'Bengaluru', verificationStatus: 'not-required' },
  { id: 'u2', role: 'seller', name: 'Karthik Shetty', mobile: '9000000002', email: 'karthik@peenyatimbers.in', password: 'Demo@123', city: 'Bengaluru', businessName: 'Peenya Timber Mart', verificationStatus: 'verified' },
  { id: 'u3', role: 'service-provider', name: 'Suresh Acharya', mobile: '9000000003', email: 'suresh.carpenter@example.com', password: 'Demo@123', city: 'Bengaluru', serviceId: 'home-carpenter', verificationStatus: 'pending' },
]
