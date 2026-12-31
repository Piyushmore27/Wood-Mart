import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'
import ToastHost from '../shared/ToastHost'

export default function PublicShell() {
  return (
    <div className="app-shell public-shell">
      <main className="app-main"><Outlet /></main>
      <BottomNav />
      <ToastHost />
    </div>
  )
}
