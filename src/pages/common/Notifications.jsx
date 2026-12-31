import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Bell, CalendarCheck, FileText, MessageCircle, PackageCheck, Truck } from 'lucide-react'
import Header from '../../components/layout/Header'
import { normalizeRole, useStore } from '../../store/useStore'

const TYPE_ICONS = {
  order: PackageCheck,
  quote: FileText,
  trip: Truck,
  booking: CalendarCheck,
  chat: MessageCircle,
  system: Bell,
}

export default function Notifications() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, role, notifications, markNotificationRead, markAllNotificationsRead } = useStore()
  const [filter, setFilter] = useState('all')

  const normalizedRole = normalizeRole(role) || 'buyer'
  const roleHome = normalizedRole === 'seller' ? '/seller'
    : normalizedRole === 'service_provider' ? '/provider'
      : normalizedRole === 'logistics_provider' ? '/logistics'
      : normalizedRole === 'logistics_company' ? '/logistics'
      : normalizedRole === 'truck_driver' ? '/driver'
      : normalizedRole === 'manufacturer' ? '/manufacturer'
      : normalizedRole === 'contractor' ? '/contractor'
        : '/buyer'

  const roleNotifications = notifications.filter((item) => !item.roles?.length || item.roles.includes(normalizedRole))
  const unreadCount = roleNotifications.filter((item) => item.unread).length
  const visibleNotifications = filter === 'unread'
    ? roleNotifications.filter((item) => item.unread)
    : roleNotifications

  const goBackToLastPage = () => {
    if (location.state?.from && location.state.from !== '/notifications') {
      navigate(location.state.from, { replace: true })
      return
    }
    if (window.history.length > 1) {
      navigate(-1)
      return
    }
    navigate(roleHome, { replace: true })
  }

  const openNotification = (item) => {
    markNotificationRead(item.id)
    navigate(item.path || roleHome)
  }

  if (!user) {
    return <Navigate to="/auth" replace />
  }

  return (
    <div className="phone-page notifications-page">
      <Header title="Notifications" back={goBackToLastPage} notification={false} />
      <main className="page-content">
        <div className="notification-actions">
          <span>{unreadCount} unread</span>
          {unreadCount > 0 && (
            <button type="button" onClick={markAllNotificationsRead}>Mark all as read</button>
          )}
        </div>

        <div className="filter-chips">
          <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            All ({roleNotifications.length})
          </button>
          <button type="button" className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>
            Unread ({unreadCount})
          </button>
        </div>

        <div className="notifications-list">
          {visibleNotifications.map((item) => {
            const Icon = TYPE_ICONS[item.type] || Bell
            return (
              <button type="button" key={item.id} className={item.unread ? 'unread' : ''} onClick={() => openNotification(item)}>
                <i><Icon size={18} /></i>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.copy}</small>
                  <em>{item.time}</em>
                </span>
                {item.unread && <b />}
              </button>
            )
          })}
          {!visibleNotifications.length && (
            <div className="empty-state">
              <Bell size={30} />
              <h3>{filter === 'unread' ? 'No unread notifications' : 'No notifications'}</h3>
              <p>You are all caught up.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
