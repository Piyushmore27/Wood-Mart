import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import logo from '../../assets/Logo.png'

export default function Splash({ onComplete }) {
  const navigate = useNavigate()
  const ref = useRef(null)
  useGSAP(() => {
    gsap.set(['.splash-mark', '.splash-title', '.splash-tagline'], { opacity: 0, y: 18 })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(ref.current, { opacity: 1 })
      return
    }
    gsap.fromTo('.splash-mark', { scale: 0.7, rotate: -8, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' })
    gsap.to('.splash-title', { y: 0, opacity: 1, delay: 0.75, duration: 0.55, ease: 'power2.out' })
    gsap.to('.splash-tagline', { y: 0, opacity: 1, delay: 1.35, duration: 0.55, ease: 'power2.out' })
  }, [])
  useEffect(() => {
    const timer = setTimeout(() => {
      gsap.to(ref.current, {
        opacity: 0,
        duration: 0.35,
        onComplete: () => onComplete?.(),
      })
    }, 2750)
    return () => clearTimeout(timer)
  }, [onComplete])
  return (
    <div className="splash" ref={ref}>
      <div className="splash-mark splash-logo"><img src={logo} alt="WoodMart" /></div>
      <h1 className="splash-title">Wood Mart</h1>
      <p className="splash-tagline">Connecting the Entire Wood industry in One Place</p>
    </div>
  )
}
