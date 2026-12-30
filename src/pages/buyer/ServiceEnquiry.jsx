import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Camera, MessageCircle } from 'lucide-react'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import { serviceProviders } from '../../data/mockData'

export default function ServiceEnquiry() {
  const navigate = useNavigate()
  const { providerId } = useParams()
  const provider = serviceProviders.find((item) => item.id === providerId) || serviceProviders[0]
  const { sendEnquiry, toast } = useStore()
  const [form, setForm] = useState({
    location: '',
    date: '',
    workDetails: '',
    quantity: '',
  })
  const [photos, setPhotos] = useState([])

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const submit = (event) => {
    event.preventEvent?.()
    event.preventDefault()
    sendEnquiry({
      product: provider.name,
      quantity: form.quantity || 'Not specified',
      location: form.location,
      preferredDate: form.date,
      workDetails: form.workDetails,
      photos: photos.length,
      type: 'Service',
      status: 'Sent',
      supplierStatus: { [provider.name]: 'Sent' },
    })
    toast('Service enquiry sent')
    navigate('/buyer/enquiries')
  }

  return (
    <div className="phone-page service-enquiry-page">
      <Header title="Service enquiry" subtitle={provider.name} back />
      <form className="service-enquiry-form" onSubmit={submit}>
        <section>
          <div className="service-enquiry-provider">
            <div style={{ backgroundImage: `linear-gradient(135deg, rgba(39,35,31,.10), rgba(39,35,31,.38)), url("${provider.images[0]}")` }} />
            <div><span>REQUESTING SERVICE</span><strong>{provider.name}</strong><p>{provider.rateUnit} · ₹{provider.rate.toLocaleString('en-IN')}</p></div>
          </div>

          <label><span>Work location</span><input required value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="Enter city or site address" /></label>
          <label><span>Preferred date</span><input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label>
          <label><span>Quantity / scope</span><input value={form.quantity} onChange={(event) => update('quantity', event.target.value)} placeholder="Example: 50 cu ft or 2 rooms" /></label>
          <label><span>Work details</span><textarea required value={form.workDetails} onChange={(event) => update('workDetails', event.target.value)} placeholder="Describe the work, dimensions and requirements" /></label>

          <label className="service-photo-upload">
            <input type="file" accept="image/*" multiple onChange={(event) => setPhotos(Array.from(event.target.files || []))} />
            <Camera size={19} />
            <span>{photos.length ? `${photos.length} photo${photos.length > 1 ? 's' : ''} selected` : 'Upload site photos'}</span>
          </label>

          {provider.categoryId === 'transport-logistics' && (
            <div className="service-enquiry-note">This enquiry is for transport planning only. No booking or payment will be processed.</div>
          )}
        </section>

        <button type="submit" className="service-enquiry-submit"><MessageCircle size={18} /> Send enquiry</button>
      </form>
    </div>
  )
}
