import { useState } from 'react'

export default function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`image-fallback ${className}`}><span>WoodMart</span></div>
    : <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />
}
