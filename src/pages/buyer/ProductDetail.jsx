import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import {
  ArrowLeft, CheckCircle2, Heart, MessageCircle, Minus,
  Package, Plus, Share2, ShieldCheck, ShoppingBag, Star, Truck, X,
} from 'lucide-react'
import { products } from '../../data/mockData'
import { useStore } from '../../store/useStore'
import '../../styles/ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const product = useMemo(() => products.find((item) => item.id === id) || products[0], [id])
  const {
    wishlist, toggleWishlist, user, setPendingAction,
    toast, addToCart, createOrder,
  } = useStore()

  const moq = Math.max(1, Number(product.moq) || 1)
  const stock = Number(product.stock) || moq
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(moq)
  const [sheet, setSheet] = useState(null)
  const [address, setAddress] = useState('Mumbai, Maharashtra')
  const [success, setSuccess] = useState(false)
  const scopeRef = useRef(null)

  useEffect(() => {
    setQuantity(moq)
  }, [id, moq])

  useEffect(() => {
    const place = searchParams.get('place')
    const qty = Number(searchParams.get('qty'))
    if (place === '1' && user) {
      setQuantity(Math.min(stock, Math.max(moq, qty || moq)))
      setSheet('checkout')
    }
  }, [searchParams, user, moq, stock])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.from('.premium-detail-animate', {
        y: 14,
        opacity: 0,
        duration: 0.32,
        stagger: 0.055,
        ease: 'power2.out',
      })
    }, scopeRef)
    return () => context.revert()
  }, [id])

  const changeQuantity = (next) => {
    setQuantity(Math.min(stock, Math.max(moq, Number(next) || moq)))
  }

  const requireLoginForPlace = () => {
    if (!user) {
      setPendingAction({ path: `/buyer/product/${product.id}`, action: 'place', quantity })
      navigate('/auth')
      return
    }
    setSheet('checkout')
  }

  const toggleSave = async () => {
    toggleWishlist(product.id)
    toast(wishlist.includes(product.id) ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  const shareProduct = async () => {
    const shareData = { title: product.name, text: `View ${product.name} on WoodMart`, url: window.location.href }
    if (navigator.share) {
      await navigator.share(shareData).catch(() => {})
    } else {
      await navigator.clipboard?.writeText(window.location.href)
      toast('Product link copied')
    }
  }

  const sendEnquiry = (event) => {
    event.preventDefault()
    useStore.getState().sendEnquiry({
      product: product.name,
      quantity: `${quantity} ${product.unit}`,
      location: address,
      supplierStatus: { [product.supplier]: 'Sent' },
    })
    setSheet(null)
    toast('Enquiry sent to supplier')
  }

  const addCart = () => {
    if (!user) {
      setPendingAction({ path: '/cart' })
      navigate('/auth')
      return
    }
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: Number(product.price),
      unit: product.unit,
      quantity,
      supplier: product.supplier,
    })
    toast(`${quantity} ${product.unit} added to cart`)
  }

  const confirmOrder = () => {
    createOrder({
      product: product.name,
      supplier: product.supplier,
      quantity: `${quantity} ${product.unit}`,
      amount: Number(product.price) * quantity,
      address,
      status: 'Order request sent',
      paymentMode: 'No online payment',
      productId: product.id,
    })
    setSheet(null)
    setSuccess(true)
  }

  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4)
  const gallery = product.images?.length ? product.images : [product.image]
  const estimated = Number(product.price) * quantity

  return (
    <motion.div
      className="premium-product-page"
      ref={scopeRef}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <header className="premium-nav">
        <button type="button" onClick={() => navigate(-1)} aria-label="Go back"><ArrowLeft size={20} /></button>
        <span>PRODUCT DETAILS</span>
        <div>
          <button type="button" onClick={shareProduct} aria-label="Share product"><Share2 size={18} /></button>
          <button type="button" onClick={toggleSave} aria-label="Save to wishlist">
            <Heart size={19} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
          </button>
        </div>
      </header>

      <section className="premium-detail-animate product-hero">
        <AnimatePresence mode="wait">
          <motion.div
            key={gallery[selectedImage]}
            className="hero-image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <img src={gallery[selectedImage]} alt={product.name} />
          </motion.div>
        </AnimatePresence>
        <div className="hero-overlay">
          <span className="product-tag"><span className="live-dot" /> VERIFIED MATERIAL</span>
          <div className="hero-bottom"><span>{product.category}</span><span>{product.grade} GRADE</span></div>
        </div>
      </section>

      <div className="premium-thumbnails premium-detail-animate">
        {gallery.map((image, index) => (
          <button type="button" key={image} className={selectedImage === index ? 'active' : ''} onClick={() => setSelectedImage(index)}>
            <img src={image} alt={`${product.name} view ${index + 1}`} />
          </button>
        ))}
      </div>

      <main className="product-info">
        <div className="product-heading premium-detail-animate">
          <div><span className="eyebrow">WOODMART COLLECTION</span><h1>{product.name}</h1></div>
          <div className="rating-pill"><Star size={15} fill="currentColor" /> {product.rating}<span>({product.reviews})</span></div>
        </div>

        <section className="premium-price-card premium-detail-animate">
          <div className="price-top">
            <div><span className="eyebrow">MARKETPLACE PRICE</span><div className="price-value"><strong>₹{Number(product.price).toLocaleString('en-IN')}</strong><span>/ {product.unit}</span></div></div>
            <div className="price-icon"><Package size={23} /></div>
          </div>
          <div className="price-divider" />
          <div className="price-bottom">
            <div><span>Minimum order</span><strong>{moq} {product.unit}</strong></div>
            <div><span>Available stock</span><strong>{stock} {product.unit}</strong></div>
          </div>
          <div className="price-divider" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div className="cart-quantity" style={{ marginTop: 0 }}>
              <button type="button" onClick={() => changeQuantity(quantity - 1)} aria-label="Decrease quantity"><Minus size={13} /></button>
              <input type="number" inputMode="numeric" min={moq} max={stock} value={quantity} onChange={(e) => changeQuantity(e.target.value)} aria-label="Quantity" />
              <button type="button" className="plus" onClick={() => changeQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={13} /></button>
            </div>
            <button type="button" className="btn btn-primary" style={{ flex: 1, height: 42, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, fontWeight: 800 }} onClick={addCart}>
              <ShoppingBag size={16} /> Add to Cart
            </button>
          </div>
        </section>

        <section className="supplier-card premium-detail-animate">
          <div className="supplier-avatar">{product.supplier?.[0] || 'W'}</div>
          <div className="supplier-details">
            <div className="supplier-name">{product.supplier}<ShieldCheck size={16} /></div>
            <span>{product.supplierCity} · {product.supplierYears} years</span>
          </div>
          <button className="supplier-chat" onClick={() => navigate('/chat')}><MessageCircle size={16} /></button>
        </section>

        <section className="spec-section premium-detail-animate">
          <div className="section-heading"><h3>Product specifications</h3></div>
          <div className="spec-grid">
            <div><span>Species</span><strong>{product.species}</strong></div>
            <div><span>Grade</span><strong>{product.grade}</strong></div>
            <div><span>Dimensions</span><strong>{product.dimensions}</strong></div>
            <div><span>Moisture</span><strong>{product.moisture}</strong></div>
            <div><span>Finish</span><strong>{product.finish}</strong></div>
            <div><span>Treatment</span><strong>{product.treatment}</strong></div>
          </div>
        </section>

        <section className="description-section premium-detail-animate">
          <h3>About this material</h3>
          <p>{product.description}</p>
        </section>

        <div className="delivery-info premium-detail-animate">
          <Truck size={19} />
          <div><strong>Delivery from {product.location}</strong><span>Minimum order: {moq} {product.unit}</span></div>
        </div>

        {related.length > 0 && (
          <section className="related-products premium-detail-animate">
            <div className="section-heading"><h3>Related products</h3></div>
            <div className="related-grid">
              {related.map((item) => (
                <button type="button" key={item.id} onClick={() => navigate(`/buyer/product/${item.id}`)}>
                  <img src={item.image} alt={item.name} />
                  <strong>{item.name}</strong>
                  <span>₹{item.price.toLocaleString('en-IN')} / {item.unit}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="product-bottom ecommerce-product-bottom">
        <button type="button" className="enquire-action" onClick={() => setSheet('enquiry')}><MessageCircle size={18} /> Send Enquiry</button>
        <button type="button" className="cart-action" onClick={addCart}><ShoppingBag size={18} /> Add to Cart</button>
        <button type="button" className="place-order-action" onClick={requireLoginForPlace}>Place Order</button>
      </footer>

      <AnimatePresence>
        {sheet && (
          <>
            <motion.button className="premium-backdrop" aria-label="Close" onClick={() => setSheet(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside
              className="premium-sheet ecommerce-checkout-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <div className="sheet-grip" />
              <div className="sheet-heading sheet-content">
                <div><span className="eyebrow">{sheet === 'checkout' ? 'ORDER REQUEST' : 'WOODMART REQUEST'}</span><h2>{sheet === 'checkout' ? 'Confirm order' : 'Send enquiry'}</h2></div>
                <button type="button" onClick={() => setSheet(null)} className="sheet-close"><X size={20} /></button>
              </div>

              {sheet === 'enquiry' ? (
                <form onSubmit={sendEnquiry}>
                  <div className="checkout-product">
                    <img src={product.image} alt={product.name} />
                    <div><strong>{product.name}</strong><span>₹{Number(product.price).toLocaleString('en-IN')} / {product.unit}</span></div>
                  </div>
                  <label className="checkout-address"><span>Delivery location</span><input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
                  <QuantityControl quantity={quantity} moq={moq} stock={stock} onChange={changeQuantity} />
                  <button type="submit" className="checkout-confirm">Send enquiry</button>
                </form>
              ) : (
                <div>
                  <div className="checkout-product">
                    <img src={product.image} alt={product.name} />
                    <div><strong>{product.name}</strong><span>{quantity} {product.unit} · {product.supplier}</span></div>
                  </div>
                  <QuantityControl quantity={quantity} moq={moq} stock={stock} onChange={changeQuantity} />
                  <label className="checkout-address"><span>Delivery address</span><textarea value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
                  <div className="checkout-summary">
                    <div><span>Item total</span><strong>₹{estimated.toLocaleString('en-IN')}</strong></div>
                    <div><span>Delivery</span><strong>To be confirmed</strong></div>
                    <div className="total"><span>Order value</span><strong>₹{estimated.toLocaleString('en-IN')}</strong></div>
                  </div>
                  <button type="button" className="checkout-confirm" onClick={confirmOrder}>Confirm order request</button>
                  <p className="checkout-payment-note">No online payment. The seller will confirm availability and delivery.</p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {success && (
          <motion.div className="order-success-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
              <CheckCircle2 size={54} />
              <h2>Order request sent</h2>
              <p>The seller will confirm availability and delivery details.</p>
              <button type="button" onClick={() => navigate('/buyer/orders')}>View My Orders</button>
              <button type="button" className="secondary" onClick={() => setSuccess(false)}>Continue browsing</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function QuantityControl({ quantity, moq, stock, onChange }) {
  return (
    <div className="checkout-quantity">
      <div><span>Quantity</span><small>MOQ {moq} · Stock {stock}</small></div>
      <div className="quantity-control">
        <button type="button" onClick={() => onChange(quantity - 1)}><Minus size={16} /></button>
        <input type="number" inputMode="numeric" min={moq} max={stock} value={quantity} onChange={(event) => onChange(event.target.value)} />
        <button type="button" onClick={() => onChange(quantity + 1)}><Plus size={16} /></button>
      </div>
    </div>
  )
}
