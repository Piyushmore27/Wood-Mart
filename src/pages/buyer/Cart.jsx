import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function Cart() {
  const navigate = useNavigate()
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    createOrder,
    toast,
  } = useStore()
  const [address, setAddress] = useState('Mumbai, Maharashtra')

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0)
    const shipping = cart.length ? 500 : 0
    return { subtotal, shipping, total: subtotal + shipping }
  }, [cart])

  const changeQuantity = (item, next) => {
    updateCartQuantity(item.productId, Math.max(1, Number(next) || 1))
  }

  const checkout = () => {
    if (!cart.length) return
    cart.forEach((item) => {
      createOrder({
        product: item.name,
        supplier: item.supplier,
        quantity: `${item.quantity} ${item.unit}`,
        amount: Number(item.price) * Number(item.quantity),
        address,
        status: 'Order request sent',
        paymentMode: 'No online payment',
        productId: item.productId,
      })
    })
    clearCart()
    toast('Cart checked out successfully')
    navigate('/buyer/orders')
  }

  return (
    <div className="phone-page buyer-cart-page">
      <header className="buyer-cart-header">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back"><ArrowLeft size={20} /></button>
        <h1>Cart</h1>
        {cart.length ? (
          <button type="button" className="cart-clear" onClick={clearCart}><Trash2 size={17} /></button>
        ) : <span />}
      </header>

      {cart.length ? (
        <main className="buyer-cart-content">
          <section className="cart-items" aria-label="Cart items">
            {cart.map((item) => (
              <article className="cart-item" key={item.productId}>
                <button type="button" className="cart-item-image" onClick={() => navigate(`/buyer/product/${item.productId}`)}>
                  <img src={item.image} alt={item.name} />
                </button>
                <div className="cart-item-details">
                  <div className="cart-item-heading">
                    <button type="button" onClick={() => navigate(`/buyer/product/${item.productId}`)}>
                      <strong>{item.name}</strong>
                    </button>
                    <button type="button" className="cart-remove" onClick={() => removeFromCart(item.productId)} aria-label={`Remove ${item.name}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <span>{item.supplier}</span>
                  <b>₹{Number(item.price).toLocaleString('en-IN')} <small>/ {item.unit}</small></b>
                  <div className="cart-quantity">
                    <button type="button" onClick={() => changeQuantity(item, Number(item.quantity) - 1)} aria-label="Decrease quantity"><Minus size={15} /></button>
                    <input
                      type="number"
                      inputMode="numeric"
                      min="1"
                      value={item.quantity}
                      onChange={(event) => changeQuantity(item, event.target.value)}
                      aria-label={`Quantity for ${item.name}`}
                    />
                    <button type="button" className="plus" onClick={() => changeQuantity(item, Number(item.quantity) + 1)} aria-label="Increase quantity"><Plus size={15} /></button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <label className="cart-address">
            <span>Delivery address</span>
            <textarea value={address} onChange={(event) => setAddress(event.target.value)} />
          </label>

          <section className="cart-summary">
            <div><span>Subtotal</span><strong>₹{totals.subtotal.toLocaleString('en-IN')}</strong></div>
            <div><span>Shipping & tax</span><strong>₹{totals.shipping.toLocaleString('en-IN')}</strong></div>
            <div className="cart-total"><span>Total</span><strong>₹{totals.total.toLocaleString('en-IN')}</strong></div>
          </section>

          <button type="button" className="cart-checkout" onClick={checkout}>Checkout Now</button>
        </main>
      ) : (
        <main className="buyer-cart-empty">
          <div><ShoppingBag size={30} /></div>
          <h2>Your cart is empty</h2>
          <p>Add products to review quantities and checkout later.</p>
          <button type="button" onClick={() => navigate('/buyer/search')}>Browse Products</button>
        </main>
      )}
    </div>
  )
}
