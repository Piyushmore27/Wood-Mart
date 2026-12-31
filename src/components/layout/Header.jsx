import { ArrowLeft, Bell, LogIn, Search } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import logoMark from '../../assets/Logo.png'
import { normalizeRole, useStore } from '../../store/useStore'

export default function Header({ title, subtitle, back, search, searchPlaceholder = 'Search services, wood, plywood, doors...', notification = true }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, role } = useStore()
  const normalizedRole = normalizeRole(role)
  const roleHome = normalizedRole === 'seller' ? '/seller'
    : normalizedRole === 'service_provider' ? '/provider'
      : normalizedRole === 'logistics_provider' ? '/logistics'
        : normalizedRole === 'logistics_company' ? '/logistics'
          : normalizedRole === 'truck_driver' ? '/driver'
            : normalizedRole === 'manufacturer' ? '/manufacturer'
              : normalizedRole === 'contractor' ? '/contractor'
        : '/buyer'
  const unreadCount = useStore((state) => state.notifications.filter((item) => item.unread && (!item.roles?.length || item.roles.includes(normalizeRole(role)))).length)

  const goBack = () => {
    if (typeof back === 'function') {
      back()
      return
    }
    if (location.pathname === '/notifications') {
      if (location.state?.from && location.state.from !== '/notifications') {
        navigate(location.state.from, { replace: true })
        return
      }
      if (window.history.length > 1) {
        navigate(-1)
        return
      }
      navigate(roleHome, { replace: true })
      return
    }
    if (window.history.length <= 1) {
      navigate(roleHome, { replace: true })
    } else {
      navigate(-1)
    }
  }
  return (
    <header className="sticky-header">
      <div className="header-row">
        {back ? <button className="icon-btn" aria-label="Back" onClick={goBack}><ArrowLeft size={20} /></button> : <img className="brand-logo" src={logoMark} alt="WoodMart" />}
        <div className="header-title">
          {title ? <strong>{title}</strong> : <strong>Wood<span>Mart</span></strong>}
          {subtitle ? <small>{subtitle}</small> : null}
        </div>
        {notification ? (
          user ? (
            <button className="icon-btn account-btn notification-bell" aria-label="Notifications" onClick={() => navigate('/notifications', { state: { from: `${location.pathname}${location.search}` } })}>
              <Bell size={20} />
              {unreadCount > 0 && <b>{unreadCount}</b>}
            </button>
          ) : (
            <button className="icon-btn account-btn" aria-label="Login" onClick={() => navigate('/auth')}>
              <LogIn size={20} />
            </button>
          )
        ) : null}
      </div>
      {search ? (
        <button className="search-bar" onClick={search}>
          <Search size={18} />
          <span>{searchPlaceholder}</span>
        </button>
      ) : null}
    </header>
  )
}
