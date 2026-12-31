import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ChevronRight, Heart } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Header from '../../components/layout/Header'
import ToastHost from '../../components/shared/ToastHost'
import { serviceCategories } from '../../data/serviceData'
import { products } from '../../data/mockData'
import ProductCarousel from '../../components/shared/ProductCarousel'

export default function Landing() {
  const navigate = useNavigate()
  const [view, setView] = useState('services')
  const featuredServices = serviceCategories.filter((item) => item.featured)
  const otherServices = serviceCategories.filter((item) => !item.featured)

  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.from('.home-service-card', { y: 20, opacity: 0, stagger: 0.09, duration: 0.5, ease: 'power2.out' })
    }
  }, [])

  const renderCard = (item) => (
    <article className="home-service-card" key={item.id} style={{ '--service-image': `url("${item.image}")` }}>
      <div className="home-service-card-overlay" />
      <span className="home-service-icon">{item.icon}</span>
      <div><h3>{item.name}</h3><p>{item.description}</p></div>
      <button onClick={() => navigate(`/buyer/services/${item.id}`)}>{item.cta}<ChevronRight size={15} /></button>
    </article>
  )

  return (
    <div className="phone-page landing-page">
      <Header
        subtitle="Connecting the Entire Wood Industry in One Place"
        search={() => navigate('/buyer/search?tab=Services')}
        searchPlaceholder="Search services..."
      />
      <div className="landing-content">
        <button className="marketplace-view-toggle" onClick={() => setView((current) => current === 'services' ? 'products' : 'services')}>
          {view === 'services' ? 'Explore Products' : 'Explore Services'}
        </button>
        {view === 'services' ? (
        <section className="services-section">
          <div className="section-heading services-heading-row">
            <div><span>EXPERT HELP</span><h2>Our Services</h2></div>
          </div>
          <div className="home-service-grid">{featuredServices.map(renderCard)}</div>
          {otherServices.length > 0 && (
            <>
              <div className="section-heading"><div><span>MORE HELP</span><h2>Other Services</h2></div></div>
              <div className="home-service-grid compact-services">{otherServices.map(renderCard)}</div>
            </>
          )}
        </section>
        ) : (
          <section className="services-section">
            <div className="section-heading services-heading-row"><div><span>MARKETPLACE</span><h2>Our Products</h2></div></div>
            <div className="product-grid">
              {products.slice(0, 8).map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image-wrap" onClick={() => navigate(`/buyer/product/${product.id}`)}><ProductCarousel images={product.images || [product.image]} alt={product.name} /></button>
                  <button className="heart-btn" aria-label="Save product"><Heart size={17} /></button>
                  <button className="product-info" onClick={() => navigate(`/buyer/product/${product.id}`)}><small>{product.category}</small><strong>{product.name}</strong><div><b>₹{product.price.toLocaleString('en-IN')}</b><span>/ {product.unit}</span></div></button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      <ToastHost />
    </div>
  )
}
