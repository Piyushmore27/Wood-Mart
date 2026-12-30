import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'
import { useStore } from '../../store/useStore'

export default function ToastHost() {
  const { toasts, removeToast } = useStore()
  useEffect(() => {
    const timers = toasts.map((toast) => setTimeout(() => removeToast(toast.id), 3500))
    return () => timers.forEach(clearTimeout)
  }, [toasts, removeToast])
  return (
    <div className="toast-host">
      {toasts.map((toast) => (
        <div className={`toast toast-${toast.tone}`} key={toast.id}>
          {toast.tone === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{toast.message}</span>
          <button aria-label="Dismiss" onClick={() => removeToast(toast.id)}><X size={16} /></button>
        </div>
      ))}
    </div>
  )
}
