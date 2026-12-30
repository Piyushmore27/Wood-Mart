import { ArrowLeft, Bell, MapPin, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import logoMark from '../../assets/Logo.png'

export default function Header({ title, subtitle, back, search, notification = true }) {
  const navigate = useNavigate()
  return (
    <header className="sticky-header">
      <div className="header-row">
        {back ? <button className="icon-btn" aria-label="Back" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button> : <img className="brand-logo" src={logoMark} alt="WoodMart" />}
        <div className="header-title">
          {title ? <strong>{title}</strong> : <strong>Wood<span>Mart</span></strong>}
          {subtitle ? <small>{subtitle}</small> : null}
        </div>
        {notification ? <button className="icon-btn notification-btn" aria-label="Notifications"><Bell size={20} /><i /></button> : null}
      </div>
      {search ? (
        <button className="search-bar" onClick={search}>
          <Search size={18} />
          <span>Search wood, plywood, doors...</span>
        </button>
      ) : null}
    </header>
  )
}
