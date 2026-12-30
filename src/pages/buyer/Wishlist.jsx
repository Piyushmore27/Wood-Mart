import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Header from '../../components/layout/Header'
import ProductImage from '../../components/shared/ProductImage'
import { products } from '../../data/mockData'
import { useStore } from '../../store/useStore'

export default function Wishlist() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist } = useStore()
  const saved = products.filter((p) => wishlist.includes(p.id))
  return (
    <div className="phone-page"><Header title="Saved items" back /><div className="page-content">
      {saved.length ? <div className="search-results">{saved.map((p) => <article className="search-result" key={p.id}><button onClick={() => navigate(`/buyer/product/${p.id}`)}><ProductImage src={p.image} alt={p.name} /></button><div onClick={() => navigate(`/buyer/product/${p.id}`)}><small>{p.category}</small><strong>{p.name}</strong><b>Ã¢â€šÂ¹{p.price.toLocaleString('en-IN')} <span>/ {p.unit}</span></b></div><button className="heart-btn static" onClick={() => toggleWishlist(p.id)}><Heart size={18} fill="currentColor" /></button></article>)}</div> :
        <div className="empty-state"><div className="empty-icon"><Heart /></div><h3>Your wishlist is empty</h3><p>Save products to compare and revisit later.</p><button className="btn btn-primary" onClick={() => navigate('/buyer/search')}>Explore products</button></div>}
    </div></div>
  )
}
