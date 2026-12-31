import { useNavigate } from 'react-router-dom'
import { Package, Wrench } from 'lucide-react'

export default function ExploreButtons({ className = '' }) {
  const navigate = useNavigate()
  return (
    <div className={`explore-buttons ${className}`}>
      <button type="button" onClick={() => navigate('/')}><Wrench size={18} /><span>Explore Services</span></button>
      <button type="button" onClick={() => navigate('/products')}><Package size={18} /><span>Explore Products</span></button>
    </div>
  )
}
