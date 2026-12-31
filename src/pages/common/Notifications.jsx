import { Navigate, useNavigate } from 'react-router-dom'
import { Bell, PackageCheck } from 'lucide-react'
import Header from '../../components/layout/Header'
import { normalizeRole, useStore } from '../../store/useStore'

export default function Notifications() {
  const navigate = useNavigate()
  const normalizedRole = normalizeRole(role)
  const roleHome = normalizedRole === 'seller' ? '/seller'
    : normalizedRole === 'service_provider' ? '/provider'
      : normalizedRole === 'logistics_provider' ? '/logistics'
      : normalizedRole === 'logistics_company' ? '/logistics'
      : normalizedRole === 'truck_driver' ? '/driver'
      : normalizedRole === 'manufacturer' ? '/manufacturer'
      : normalizedRole === 'contractor' ? '/contractor'
        : '/buyer'
  const roleNotifications = notifications.filter((item) => !item.roles?.length || item.roles.includes(normalizedRole))

  const openNotification = (item) => {
    markNotificationRead(item.id)
    let path = item.path || roleHome
    if (normalizedRole === 'seller') {
      if (path === '/logistics/requests') path = '/seller/logistics'
      if (path === '/buyer/orders') path = '/seller/orders'
    } else if (normalizedRole === 'logistics_provider' && path === '/buyer/orders') {
      path = '/logistics/shipments'
    } else if (normalizedRole === 'service_provider' && path === '/buyer/orders') {
      path = '/provider/bookings'
    }
    navigate(path)
  }

  if (!user) {
    return <Navigate to={roleHome} replace />
  }

  return (
    <div className="phone-page notifications-page">
      <Header title="Notifications" back />
      <main className="page-content">
        <div className="notification-actions">
          <span>{roleNotifications.filter((item) => item.unread).length} unread</span>
          <button onClick={markAllNotificationsRead}>Mark all as read</button>
        </div>
        <div className="notifications-list">
          {roleNotifications.map((item) => (
            <button key={item.id} className={item.unread ? 'unread' : ''} onClick={() => openNotification(item)}>
              <i><PackageCheck size={18} /></i>
              <span><strong>{item.title}</strong><small>{item.copy}</small><em>{item.time}</em></span>
              {item.unread && <b />}
            </button>
          ))}
          {!roleNotifications.length && (
            <div className="empty-state"><Bell size={30} /><h3>No notifications</h3><p>You are all caught up.</p></div>
          )}
        </div>
      </main>
    </div>
  )
}
