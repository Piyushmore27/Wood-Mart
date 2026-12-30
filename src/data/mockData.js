import teakPlanksImage from '../assets/teak-wood-planks.png'
import sawmillProcessingImage from '../assets/sawmill-processing.png'
import marineGradePlywoodImage from '../assets/marine-grade-plywood.png'
import solidOakDoorImage from '../assets/solid-oak-door.png'

export const categories = [
  { id: 'timber', name: 'Timber', icon: '🌲', image: 'https://images.unsplash.com/photo-1531914149726-4c0ca0e1a8b9?auto=format&fit=crop&w=700&q=85' },
  { id: 'plywood', name: 'Plywood', icon: '▦', image: marineGradePlywoodImage },
  { id: 'doors', name: 'Frames & Windows', icon: '🚪', image: solidOakDoorImage },
  { id: 'furniture', name: 'Ready Furniture', icon: '🪑', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85' },
  { id: 'panels', name: 'Panels', icon: '▤', image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=700&q=85' },
  { id: 'hardware', name: 'Hardware', icon: '⚙️', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=700&q=85' },
  { id: 'standing-trees', name: 'Standing Trees', icon: '🌳', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=85' },
  { id: 'raw-timber', name: 'Raw Wood ', icon: '🪵', image: 'https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=700&q=85' },
  { id: 'furniture-materials', name: 'Furniture Raw Materials', icon: '🧰', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85' },
  { id: 'wood-waste', name: 'Wood Waste', icon: '♻️', image: 'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?auto=format&fit=crop&w=700&q=85' },
]

export const serviceCategories = [
  { id: 'logging-cutting', name: 'Logging & Cutting', icon: '🪓', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=85', description: 'Tree felling, log cutting and on-site timber preparation.' },
  { id: 'sawmill-processing', name: 'Sawmill & Processing', icon: '▥', image: sawmillProcessingImage, description: 'Sawing, seasoning, treatment and planing.' },
  { id: 'custom-manufacturing', name: 'Custom Manufacturing', icon: '🪚', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85', description: 'Custom furniture, doors and bulk manufacturing.' },
  { id: 'interior-woodwork', name: 'Interior & Woodwork', icon: '🏠', image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=700&q=85', description: 'Carpentry, modular kitchens, wardrobes and panelling.' },
  { id: 'transport-logistics', name: 'Transport & Logistics', icon: '🚚', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=85', description: 'Truck, loading and unloading support.' },
  { id: 'wood-recycling', name: 'Wood Waste & Recycling', icon: '♻️', image: 'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?auto=format&fit=crop&w=700&q=85', description: 'Sawdust, offcuts, chips and scrap wood collection.' },
]

const productCatalog = [
  { id: 'p1', name: 'Teak Wood Planks', category: 'Timber', species: 'Teak', grade: 'Premium A', dimensions: '12 ft x 6 in x 1 in', moisture: '12%', finish: 'Natural', treatment: 'Kiln dried', price: 1850, unit: 'cu ft', moq: 10, stock: 420, location: 'Mumbai', supplier: 'Greenleaf Timbers', supplierCity: 'Mumbai', supplierYears: 18, rating: 4.8, reviews: 124, image: teakPlanksImage, featured: true, trending: true, description: 'Responsibly sourced teak planks for furniture, interiors and structural applications.' },
  { id: 'p2', name: 'Marine Grade Plywood', category: 'Plywood', species: 'Birch', grade: 'BWP 710', dimensions: '8 ft x 4 ft', moisture: '10%', finish: 'Smooth', treatment: 'Boiling water resistant', price: 168, unit: 'sq ft', moq: 100, stock: 1800, location: 'Pune', supplier: 'Shree Plywood Hub', supplierCity: 'Pune', supplierYears: 12, rating: 4.7, reviews: 89, image: marineGradePlywoodImage, featured: true, trending: true, description: 'High-strength marine plywood suitable for kitchens, wardrobes and exterior applications.' },
  { id: 'p3', name: 'Sal Wood Beams', category: 'Timber', species: 'Sal', grade: 'Commercial', dimensions: '10 ft x 8 in x 4 in', moisture: '14%', finish: 'Saw finish', treatment: 'Seasoned', price: 1250, unit: 'cu ft', moq: 20, stock: 260, location: 'Nagpur', supplier: 'Royal Forest Woods', supplierCity: 'Nagpur', supplierYears: 15, rating: 4.6, reviews: 62, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85', featured: true, description: 'Durable sal wood beams for roofing, construction and heavy furniture work.' },
  { id: 'p4', name: 'Designer Veneer Panels', category: 'Panels', species: 'Veneer', grade: 'Natural veneer', dimensions: '8 ft x 4 ft', moisture: '9%', finish: 'Natural grain', treatment: 'Pressed', price: 420, unit: 'sheet', moq: 25, stock: 520, location: 'Ahmedabad', supplier: 'Woodcraft India', supplierCity: 'Ahmedabad', supplierYears: 20, rating: 4.9, reviews: 201, image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=700&q=85', featured: true, trending: true, description: 'Premium natural veneer panels for wall cladding and high-end furniture.' },
  { id: 'p5', name: 'Solid Oak Door', category: 'Doors', species: 'Oak', grade: 'Solid wood', dimensions: '7 ft x 3 ft', moisture: '11%', finish: 'Matte', treatment: 'Seasoned', price: 7800, unit: 'piece', moq: 5, stock: 74, location: 'Bengaluru', supplier: 'Urban Doorworks', supplierCity: 'Bengaluru', supplierYears: 9, rating: 4.5, reviews: 47, image: solidOakDoorImage, trending: true, description: 'Solid oak doors manufactured for durability and refined interiors.' },
  { id: 'p6', name: 'Birch Plywood Boards', category: 'Plywood', species: 'Birch', grade: 'BB/BB', dimensions: '8 ft x 4 ft', moisture: '10%', finish: 'Sanded', treatment: 'Exterior grade', price: 145, unit: 'sq ft', moq: 50, stock: 950, location: 'Surat', supplier: 'Shree Plywood Hub', supplierCity: 'Surat', supplierYears: 12, rating: 4.4, reviews: 38, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85', description: 'Smooth birch plywood boards for cabinetry and modular furniture.' },
  { id: 'p7', name: 'Rosewood Slabs', category: 'Timber', species: 'Rosewood', grade: 'Export quality', dimensions: '6 ft x 18 in x 2 in', moisture: '12%', finish: 'Natural', treatment: 'Kiln dried', price: 3200, unit: 'cu ft', moq: 8, stock: 96, location: 'Kochi', supplier: 'Greenleaf Timbers', supplierCity: 'Kochi', supplierYears: 18, rating: 4.8, reviews: 76, image: 'https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=700&q=85', trending: true, description: 'Export-quality rosewood slabs for statement furniture and premium interiors.' },
  { id: 'p8', name: 'Cabinet Hinges Set', category: 'Hardware', species: 'Stainless steel', grade: 'Soft-close', dimensions: 'Standard set', moisture: 'Not applicable', finish: 'Nickel', treatment: 'Anti-corrosion', price: 96, unit: 'piece', moq: 100, stock: 2400, location: 'Delhi', supplier: 'BuildPro Hardware', supplierCity: 'Delhi', supplierYears: 8, rating: 4.6, reviews: 93, image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=700&q=85', description: 'Soft-close cabinet hinge set for modular kitchens and wardrobes.' },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1531914149726-4c0ca0e1a8b9?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=700&q=85',
]

export const products = productCatalog.map((product, index) => ({
  ...product,
  images: product.id === 'p1'
    ? [teakPlanksImage, teakPlanksImage, teakPlanksImage]
    : product.id === 'p2'
    ? [marineGradePlywoodImage, marineGradePlywoodImage, marineGradePlywoodImage]
    : product.id === 'p5'
    ? [solidOakDoorImage, solidOakDoorImage, solidOakDoorImage]
    : [
        product.image,
        galleryImages[(index + 1) % galleryImages.length],
        galleryImages[(index + 2) % galleryImages.length],
      ],
}))

export const suppliers = [
  { id: 's1', name: 'Greenleaf Timbers', location: 'Mumbai, Maharashtra', rating: 4.8, orders: 1240, verified: true, response: '12 min', category: 'Timber & Logs' },
  { id: 's2', name: 'Shree Plywood Hub', location: 'Pune, Maharashtra', rating: 4.7, orders: 860, verified: true, response: '18 min', category: 'Plywood & Boards' },
  { id: 's3', name: 'Royal Forest Woods', location: 'Nagpur, Maharashtra', rating: 4.6, orders: 620, verified: true, response: '25 min', category: 'Timber' },
  { id: 's4', name: 'Woodcraft India', location: 'Ahmedabad, Gujarat', rating: 4.9, orders: 1510, verified: true, response: '9 min', category: 'Panels & Veneers' },
]

export const serviceProviders = [
  {
    id: 'sp1',
    name: 'Greenleaf Sawing Works',
    categoryId: 'sawmill-processing',
    city: 'Mumbai',
    location: 'Andheri East, Mumbai',
    rating: 4.8,
    reviews: 86,
    verified: true,
    available: true,
    rate: 185,
    rateUnit: 'per CFT',
    description: 'Professional sawing, seasoning and planing for commercial and residential wood projects.',
    serviceArea: 'Mumbai, Navi Mumbai, Thane',
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1531914149726-4c0ca0e1a8b9?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'sp2',
    name: 'UrbanWood Interiors',
    categoryId: 'interior-woodwork',
    city: 'Pune',
    location: 'Baner, Pune',
    rating: 4.7,
    reviews: 64,
    verified: true,
    available: true,
    rate: 450,
    rateUnit: 'per sq ft',
    description: 'Modular kitchen, wardrobe, false ceiling and custom woodwork services.',
    serviceArea: 'Pune and surrounding districts',
    images: [
      'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'sp3',
    name: 'Swift Timber Logistics',
    categoryId: 'transport-logistics',
    city: 'Mumbai',
    location: 'Bhiwandi, Mumbai',
    rating: 4.6,
    reviews: 51,
    verified: true,
    available: false,
    rate: 3500,
    rateUnit: 'per trip',
    description: 'Timber, plywood and furniture transport with loading and unloading support.',
    serviceArea: 'Maharashtra',
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'sp4',
    name: 'Royal Forest Services',
    categoryId: 'logging-cutting',
    city: 'Nagpur',
    location: 'Wardha Road, Nagpur',
    rating: 4.5,
    reviews: 39,
    verified: false,
    available: true,
    rate: 1200,
    rateUnit: 'per day',
    description: 'Standing tree assessment, permit-assisted logging and on-site cutting.',
    serviceArea: 'Nagpur, Wardha and Chandrapur',
    images: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'sp5',
    name: 'Craftline Furniture Works',
    categoryId: 'custom-manufacturing',
    city: 'Ahmedabad',
    location: 'Sanand, Ahmedabad',
    rating: 4.9,
    reviews: 102,
    verified: true,
    available: true,
    rate: 2800,
    rateUnit: 'per piece',
    description: 'Bulk furniture, doors and custom wooden fixtures for homes and projects.',
    serviceArea: 'Ahmedabad, Gandhinagar and Surat',
    images: [
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'sp6',
    name: 'EcoWood Reclaim',
    categoryId: 'wood-recycling',
    city: 'Surat',
    location: 'Sachin, Surat',
    rating: 4.4,
    reviews: 28,
    verified: true,
    available: true,
    rate: 90,
    rateUnit: 'per CFT',
    description: 'Wood waste collection, sawdust recycling and reclaimed offcut supply.',
    serviceArea: 'Surat and South Gujarat',
    images: [
      'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?auto=format&fit=crop&w=900&q=85',
    ],
  },
]
