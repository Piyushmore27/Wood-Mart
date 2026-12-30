import { PackageCheck, Truck } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

const steps = ['Confirmed', 'Packed', 'In transit', 'Delivered']

export default function SellerOrders() {
  const { orders, updateOrder, toast } = useStore()
  const advance = (order) => {
    const nextStep = Math.min(order.step + 1, 3)
    updateOrder(order.id, { step: nextStep, status: steps[nextStep] })
    toast(nextStep === 3 ? 'Order marked delivered' : `Order moved to ${steps[nextStep]}`)
  }
  return (
    <div className="phone-page">
      <Header title="Order management" back />
      <div className="page-content">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-card-header"><div><strong>{order.product}</strong><span>{order.id} Ã‚Â· {order.quantity}</span></div><em className="order-status">{order.status}</em></div>
            <div className="order-progress">
              {steps.map((step, index) => (
                <div key={step} className={`order-step ${index < order.step ? 'done' : ''} ${index === order.step ? 'active' : ''}`}>
                  <i>{index === 2 ? <Truck size={12} /> : index === 0 ? <PackageCheck size={12} /> : index + 1}</i><span>{step}</span>
                </div>
              ))}
            </div>
            <div className="order-meta"><div><span>Buyer</span><strong>Rahul Mehta</strong></div><div><span>Destination</span><strong>{order.address}</strong></div></div>
            <div className="seller-order-actions"><button className="order-action" onClick={() => toast('Demo tracking details opened')}>Track shipment</button><button className="order-action primary" disabled={order.step === 3} onClick={() => advance(order)}>{order.step === 3 ? 'Delivered' : `Move to ${steps[order.step + 1]}`}</button></div>
          </article>
        ))}
      </div>
    </div>
  )
}
