import { useEffect, useRef, useState } from 'react'
import ProductImage from './ProductImage'

export default function ProductCarousel({ images = [], alt = '', interval = 2600 }) {
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    if (images.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timerRef.current = setInterval(() => setActive((current) => (current + 1) % images.length), interval)
    return () => clearInterval(timerRef.current)
  }, [images, interval])

  if (!images.length) return null

  return (
    <div className="product-carousel" aria-label={`${alt} image gallery`}>
      <div className="product-carousel-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {images.map((src, index) => (
          <div className="product-carousel-slide" key={`${src}-${index}`}>
            <ProductImage src={src} alt={`${alt} ${index + 1}`} />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="carousel-dots" aria-hidden="true">
          {images.map((_, index) => (
            <span key={index} className={index === active ? 'active' : ''} />
          ))}
        </div>
      )}
    </div>
  )
}
