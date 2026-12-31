import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Heart, ShoppingBag } from 'lucide-react'
import Header from '../../components/layout/Header'
import ProductCarousel from '../../components/shared/ProductCarousel'
import ToastHost from '../../components/shared/ToastHost'
import { categories, products } from '../../data/mockData'
import { useStore } from '../../store/useStore'
import ExploreButtons from '../../components/shared/ExploreButtons'

export default function Products() {
  const navigate = useNavigate()
  const { user, wishlist, toggleWishlist, addToCart, setPendingAction, toast } = useStore()
  const [active, setActive] = useState('All')
  const filtered = useMemo(
    () => active === 'All' ? products : products.filter((product) => product.category.toLowerCase() === active.toLowerCase()),
    [active],
  )

  const requireSave = (product) => {
    if (!user) {
      setPendingAction({ path: '/buyer/wishlist' })
      navigate('/auth')
      return
    }
    toggleWishlist(product.id)
    toast(wishlist.includes(product.id) ? 'Removed from saved items' : 'Saved to wishlist')
  }

  const handleAddToCart = (product) => {
    if (!user) {
      setPendingAction({ path: '/cart' })
      navigate('/auth')
      return
    }
    const qty = Math.max(1, Number(product.moq) || 1)
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: Number(product.price),
      unit: product.unit,
      quantity: qty,
      supplier: product.supplier,
    })
    toast(`${product.name} added to cart`)
  }

  return (
    <div className="phone-page products-page">
      <Header
        subtitle="Connecting the Entire Wood Industry in One Place"
        search={() => navigate('/buyer/search?tab=Products')}
        searchPlaceholder="Search wood, plywood, doors..."
      />
      <div className="landing-content">
        {/* <ExploreButtons /> */}
        <section>
          <div className="section-heading services-heading-row">
            <div><span>EXPLORE</span><h2>Our Products</h2></div>
            <button className="explore-pill" onClick={() => navigate('/')}>Services <ChevronRight size={14} /></button>
          </div>
        </section>
        <section>
          <div className="section-heading"><div><span>EXPLORE</span><h2>Wood categories</h2></div></div>
          <div className="category-row">
            <button className={active === 'All' ? 'category-chip active' : 'category-chip'} onClick={() => setActive('All')}><i></i><span>All</span></button>
            {categories.map((category) => (
              <button key={category.id} className={active === category.name ? 'category-chip active' : 'category-chip'} onClick={() => setActive(category.name)}>
                <i>{category.icon}</i><span>{category.name}</span>
              </button>
            ))}
          </div>
        </section>
        <section>
          <div className="section-heading"><div><span>TRENDING NOW</span><h2>Popular materials</h2></div><button onClick={() => navigate('/buyer/search?tab=Products')}>View all <ChevronRight size={16} /></button></div>
          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <button className="product-image-wrap" onClick={() => navigate(`/buyer/product/${product.id}`)}>
                  <ProductCarousel images={product.images || [product.image]} alt={product.name} />
                  {product.featured && <em>Featured</em>}
                </button>
                <button className={wishlist.includes(product.id) ? 'heart-btn active' : 'heart-btn'} aria-label="Save product" onClick={() => requireSave(product)}>
                  <Heart size={17} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                </button>
                <button className="product-info" onClick={() => navigate(`/buyer/product/${product.id}`)}>
                  <small>{product.category},{product.grade}</small>
                  <strong>{product.name}</strong>
                  <div><b>{product.price.toLocaleString('en-IN')}</b><span>/ {product.unit}</span></div>
                  <p>{product.rating} {product.location}</p>
                </button>
                <button type="button" className="product-card-cart" onClick={() => handleAddToCart(product)}>
                  <ShoppingBag size={13} /> Add to Cart
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
      <ToastHost />
    </div>
  )
}
