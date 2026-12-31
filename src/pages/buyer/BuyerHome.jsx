import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Heart } from 'lucide-react'
import Header from '../../components/layout/Header'
import ProductCarousel from '../../components/shared/ProductCarousel'
import { useStore } from '../../store/useStore'
import { products } from '../../data/mockData'
import { serviceCategories } from '../../data/serviceData'
import ExploreButtons from '../../components/shared/ExploreButtons'

export default function BuyerHome() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, toast } = useStore()
  const [tab, setTab] = useState('Services')
  const featuredServices = useMemo(() => serviceCategories.filter((item) => item.featured), [])

  const saveProduct = (event, product) => {
    event.stopPropagation()
    toggleWishlist(product.id)
    toast(wishlist.includes(product.id) ? 'Removed from saved items' : 'Saved to wishlist')
  }

  return (
    <div className="phone-page">
      <Header subtitle="Connecting the Entire Wood Industry in One Place" />
      <div className="page-content">
        {/* <ExploreButtons /> */}
        <div className="marketplace-tabs">
          {['Services', 'Products'].map((name) => (
            <button key={name} className={tab === name ? 'active' : ''} onClick={() => setTab(name)}>{name}</button>
          ))}
        </div>
        {tab === 'Services' ? (
          <section>
            <div className="section-heading"><div><span>EXPERT HELP</span><h2>Our Services</h2></div></div>
            <div className="home-service-grid">
              {featuredServices.map((item) => (
                <article className="home-service-card" key={item.id} style={{ '--service-image': `url("${item.image}")` }}>
                  <div className="home-service-card-overlay" />
                  <span className="home-service-icon">{item.icon}</span>
                  <div><h3>{item.name}</h3><p>{item.description}</p></div>
                  <button onClick={() => navigate(`/buyer/services/${item.id}`)}>{item.cta}<ChevronRight size={15} /></button>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section>
            <div className="section-heading"><div><span>EXPLORE</span><h2>Popular materials</h2></div><button onClick={() => navigate('/buyer/search?tab=Products')}>View all <ChevronRight size={16} /></button></div>
            <div className="product-grid">
              {products.slice(0, 6).map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image-wrap" onClick={() => navigate(`/buyer/product/${product.id}`)}><ProductCarousel images={product.images || [product.image]} alt={product.name} /></button>
                  <button className={wishlist.includes(product.id) ? 'heart-btn active' : 'heart-btn'} onClick={(event) => saveProduct(event, product)} aria-label="Save product"><Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <button className="product-info" onClick={() => navigate(`/buyer/product/${product.id}`)}><small>{product.category}, {product.grade}</small><strong>{product.name}</strong><div><b>{product.price.toLocaleString('en-IN')}</b><span>/ {product.unit}</span></div></button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
