import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import logo from '../../assets/Logo.png'

export default function Splash() {
  const navigate = useNavigate()
  const ref = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(ref.current, { opacity: 1 })
      return
    }
    gsap.fromTo('.splash-mark', { scale: 0.7, rotate: -8, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' })
    gsap.from('.splash-title', { y: 18, opacity: 0, delay: 0.35, duration: 0.5 })
  }, [])
  useEffect(() => {
    const timer = setTimeout(() => navigate('/auth?onboarding=1', { replace: true }), 1800)
    return () => clearTimeout(timer)
  }, [navigate])
  return (
    <div className="splash" ref={ref}>
      <div className="splash-mark splash-logo"><img src={logo} alt="WoodMart" /></div>
      <p>Timber. Trust. Together.</p>
      <div className="demo-badge">DEMO MARKETPLACE</div>
    </div>
  )
}
