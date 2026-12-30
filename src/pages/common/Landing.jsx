import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Heart, Search, SlidersHorizontal, Store } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Header from '../../components/layout/Header'
import ProductImage from '../../components/shared/ProductImage'
import ProductCarousel from '../../components/shared/ProductCarousel'
import ToastHost from '../../components/shared/ToastHost'
import { categories, products } from '../../data/mockData'
import { useStore } from '../../store/useStore'

export default function Landing() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, toast, setRole, setUser } = useStore()
  const [active, setActive] = useState('All')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 550)
    return () => clearTimeout(timer)
  }, [])
  useGSAP(() => {
    if (!loading && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.from('.product-card', { y: 18, opacity: 0, stagger: 0.07, duration: 0.45, ease: 'power2.out' })
    }
  }, [loading])
  const filtered = useMemo(() => active === 'All' ? products : products.filter((p) => p.category.toLowerCase() === active.toLowerCase()), [active])
  const requireSave = (product) => {
    if (!useStore.getState().user) {
      useStore.getState().setPendingAction({ path: '/buyer/wishlist' })
      navigate('/auth')
      return
    }
    toggleWishlist(product.id)
    toast(wishlist.includes(product.id) ? 'Removed from saved items' : 'Saved to wishlist')
  }
  return (
    <div className="phone-page landing-page">
      <Header subtitle="Connecting the Entire Wood Industry in One Place" search={() => navigate('/buyer/search')} />
      <div className="landing-content">
        <button className="role-switcher" onClick={() => navigate('/auth')}><span><Store size={16} /> <b>Buyer / Seller demo</b></span><ChevronRight size={16} /></button>
        <section>
          <div className="section-heading"><div><span>EXPLORE</span><h2>Wood categories</h2></div></div>
          <div className="category-row">
            <button className={active === 'All' ? 'category-chip active' : 'category-chip'} onClick={() => setActive('All')}><i></i><span>All</span></button>
            {categories.map((category) => (
              <button key={category.id} className={active === category.name ? 'category-chip active' : 'category-chip'} onClick={() => setActive(category.name)}><i>{category.icon}</i><span>{category.name}</span></button>
            ))}
          </div>
        </section>
        <section>
          <div className="section-heading"><div><span>TRENDING NOW</span><h2>Popular materials</h2></div><button onClick={() => navigate('/buyer/search')}>View all <ChevronRight size={16} /></button></div>
          {loading ? <div className="product-grid">{[1,2,3,4].map((n) => <div className="product-skeleton" key={n} />)}</div> :
            <div className="product-grid">
              {filtered.map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image-wrap" onClick={() => navigate(`/buyer/product/${product.id}`)}>
                    <ProductCarousel
                      images={product.images || [product.image]}
                      alt={product.name}
                    />
                    {product.featured && <em>Featured</em>}
                  </button>
                  <button className={wishlist.includes(product.id) ? 'heart-btn active' : 'heart-btn'} aria-label="Save product" onClick={() => requireSave(product)}><Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <button className="product-info" onClick={() => navigate(`/buyer/product/${product.id}`)}>
                    <small>{product.category},{product.grade}</small>
                    <strong>{product.name}</strong>
                    <div><b>{product.price.toLocaleString('en-IN')}</b><span>/ {product.unit}</span></div>
                    <p> {product.rating} {product.location}</p>
                  </button>
                </article>
              ))}
            </div>}
        </section>
      </div>
      <ToastHost />
    </div>
  )
}
