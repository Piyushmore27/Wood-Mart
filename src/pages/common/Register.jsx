import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { useStore } from '../../store/useStore'
import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import { AUTO_APPROVE } from '../../config/verification'

const DEMO_USERS_KEY = 'woodmart-demo-users'

const initialForm = {
  fullName: '', whoAreYou: '', providerType: '', workType: '', logisticsType: '',
  mobile: '', email: '', password: '', confirmPassword: '', city: '',
  deliveryAddress: '', businessName: '', shopAddress: '', gst: '',
  experience: '', serviceArea: '', visitCharge: '',
  fleetSize: '', companyName: '',
  vehicleType: '', vehicleNumber: '', capacity: '',
  workshopName: '', productionCapacity: '', teamSize: '', skills: '',
}

export default function Register() {
  const navigate = useNavigate()
  const { login, setRole, setSellerVerification, toast } = useStore()
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState({})

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const changeWho = (value) => setForm((current) => ({
    ...initialForm,
    fullName: current.fullName,
    mobile: current.mobile,
    email: current.email,
    password: current.password,
    confirmPassword: current.confirmPassword,
    city: current.city,
    whoAreYou: value,
  }))

  const changeProviderType = (value) => setForm((current) => ({
    ...current,
    providerType: value,
    workType: '',
    logisticsType: '',
    deliveryAddress: '',
    businessName: '',
    shopAddress: '',
    gst: '',
    experience: '',
    serviceArea: '',
    visitCharge: '',
    fleetSize: '',
    companyName: '',
    vehicleType: '',
    vehicleNumber: '',
    capacity: '',
    workshopName: '',
    productionCapacity: '',
    teamSize: '',
    skills: '',
  }))

  const changeLogisticsType = (value) => setForm((current) => ({
    ...current,
    logisticsType: value,
    companyName: '',
    fleetSize: '',
    vehicleType: '',
    vehicleNumber: '',
    capacity: '',
    serviceArea: '',
  }))

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Enter your full name'
    if (!form.whoAreYou) next.whoAreYou = 'Choose who you are'
    if (form.whoAreYou === 'Service Provider' && !form.providerType) next.providerType = 'Choose a service provider type'
    if (form.providerType === 'Individual' && !form.workType) next.workType = 'Choose your work type'
    if (form.providerType === 'Logistics' && !form.logisticsType) next.logisticsType = 'Choose company or truck driver'
    if (!/^\d{10}$/.test(form.mobile)) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirmPassword) next.confirmPassword = 'Passwords do not match'
    if (!form.city.trim()) next.city = 'Enter your city'

    if (form.whoAreYou === 'Buyer' && !form.deliveryAddress.trim()) next.deliveryAddress = 'Enter your delivery address'
    if (form.providerType === 'Seller' && (!form.businessName.trim() || !form.shopAddress.trim())) next.seller = 'Enter business name and shop address'
    if (form.providerType === 'Individual' && (!form.experience.trim() || !form.serviceArea.trim() || !form.visitCharge.trim())) next.individual = 'Enter experience, service area and visit charge'
    if (form.logisticsType === 'Company' && (!form.companyName.trim() || !form.fleetSize.trim() || !form.serviceArea.trim())) next.logistics = 'Enter company name, fleet size and service area'
    if (form.logisticsType === 'Truck Driver' && (!form.vehicleType.trim() || !form.vehicleNumber.trim() || !form.capacity.trim() || !form.serviceArea.trim())) next.logistics = 'Enter vehicle details and service area'
    if (form.providerType === 'Manufacturer / Workshop' && (!form.workshopName.trim() || !form.productionCapacity.trim() || !form.serviceArea.trim())) next.manufacturer = 'Enter workshop name, production capacity and service area'
    if (form.providerType === 'Contractor / Team' && (!form.teamSize.trim() || !form.skills.trim() || !form.serviceArea.trim())) next.contractor = 'Enter team size, skills and service area'
    if (!terms) next.terms = 'Accept Terms & Privacy Policy'

    setErrors(next)
    if (Object.keys(next).length) return

    const role = form.whoAreYou === 'Buyer' ? 'buyer'
      : form.providerType === 'Seller' ? 'seller'
      : form.providerType === 'Logistics'
        ? (form.logisticsType === 'Truck Driver' ? 'truck_driver' : 'logistics_company')
      : form.providerType === 'Manufacturer / Workshop' ? 'manufacturer'
      : form.providerType === 'Contractor / Team' ? 'contractor'
      : 'service_provider'

    const account = { ...form, role, verificationStatus: AUTO_APPROVE ? 'verified' : 'pending', createdAt: new Date().toISOString() }
    let accounts = []
    try { accounts = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || '[]') } catch { accounts = [] }
    accounts = [...accounts.filter((item) => item.mobile !== form.mobile && item.email?.toLowerCase() !== form.email.toLowerCase()), account]
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(accounts))

    login(form.mobile, role, { name: form.fullName, email: form.email })
    setRole(role)
    setSellerVerification(role === 'buyer' ? 'Approved' : AUTO_APPROVE ? 'Approved' : 'Pending')
    toast(AUTO_APPROVE ? 'Account created and approved' : 'Account created')
    navigate(role === 'seller' ? '/seller'
      : role === 'logistics_company' ? '/logistics'
        : role === 'truck_driver' ? '/driver'
          : role === 'manufacturer' ? '/manufacturer'
            : role === 'contractor' ? '/contractor'
              : role === 'service_provider' ? '/provider'
                : '/buyer', { replace: true })
  }

  return (
    <div className="auth-page register-page">
      <header className="auth-header"><button className="icon-btn" onClick={() => navigate('/auth')}><ArrowLeft size={20} /></button><strong>Create Account</strong><span /></header>
      <form className="auth-content register-content" onSubmit={submit}>
        <div className="eyebrow">NEW USER</div>

        <label className="auth-field"><span>Full name *</span><input value={form.fullName} onChange={(event) => update('fullName', event.target.value)} placeholder="Enter full name" />{errors.fullName && <small className="field-error">{errors.fullName}</small>}</label>

        <label className="auth-field"><span>Who are you? *</span><Select value={form.whoAreYou} onChange={(event) => changeWho(event.target.value)}><option value="">Select role</option><option>Buyer</option><option>Service Provider</option></Select>{errors.whoAreYou && <small className="field-error">{errors.whoAreYou}</small>}</label>

        {form.whoAreYou === 'Service Provider' && (
          <label className="auth-field"><span>Service type *</span><Select value={form.providerType} onChange={(event) => changeProviderType(event.target.value)}><option value="">Select service type</option><option>Seller</option><option>Individual</option><option>Logistics</option><option>Manufacturer / Workshop</option><option>Contractor / Team</option></Select>{errors.providerType && <small className="field-error">{errors.providerType}</small>}</label>
        )}

        {form.providerType === 'Individual' && (
          <label className="auth-field"><span>Work type *</span><Select value={form.workType} onChange={(event) => update('workType', event.target.value)}><option value="">Select work</option><option>Carpenter</option><option>Painter</option><option>Polisher</option><option>Other</option></Select>{errors.workType && <small className="field-error">{errors.workType}</small>}</label>
        )}

        {form.providerType === 'Logistics' && (
          <label className="auth-field"><span>Logistics type *</span><Select value={form.logisticsType} onChange={(event) => changeLogisticsType(event.target.value)}><option value="">Select logistics type</option><option value="Company">Company</option><option value="Truck Driver">Truck Driver</option></Select>{errors.logisticsType && <small className="field-error">{errors.logisticsType}</small>}</label>
        )}

        {form.whoAreYou === 'Buyer' && (
          <section className="register-extra-section">
            <h2>Buyer details</h2>
            <label className="auth-field"><span>Delivery address *</span><textarea value={form.deliveryAddress} onChange={(event) => update('deliveryAddress', event.target.value)} />{errors.deliveryAddress && <small className="field-error">{errors.deliveryAddress}</small>}</label>
          </section>
        )}

        {form.providerType === 'Seller' && (
          <section className="register-extra-section">
            <h2>Seller details</h2>
            <label className="auth-field"><span>Business name *</span><input value={form.businessName} onChange={(event) => update('businessName', event.target.value)} /></label>
            <label className="auth-field"><span>Shop address *</span><textarea value={form.shopAddress} onChange={(event) => update('shopAddress', event.target.value)} /></label>
            <label className="auth-field"><span>GST number (optional)</span><input value={form.gst} onChange={(event) => update('gst', event.target.value.toUpperCase())} />
            {errors.seller && <small className="field-error">{errors.seller}</small>}</label>
          </section>
        )}

        {form.providerType === 'Individual' && (
          <section className="register-extra-section">
            <h2>{form.workType || 'Individual'} details</h2>
            <label className="auth-field"><span>Experience *</span><input value={form.experience} onChange={(event) => update('experience', event.target.value)} placeholder="Years or projects" /></label>
            <label className="auth-field"><span>Service area *</span><input value={form.serviceArea} onChange={(event) => update('serviceArea', event.target.value)} /></label>
            <label className="auth-field"><span>Visit charge *</span><input value={form.visitCharge} inputMode="numeric" onChange={(event) => update('visitCharge', event.target.value.replace(/\D/g, ''))} placeholder="₹" /></label>
            {errors.individual && <small className="field-error">{errors.individual}</small>}
          </section>
        )}

        {form.logisticsType === 'Company' && (
          <section className="register-extra-section">
            <h2>Logistics company details</h2>
            <label className="auth-field"><span>Company name *</span><input value={form.companyName} onChange={(event) => update('companyName', event.target.value)} /></label>
            <label className="auth-field"><span>Fleet size *</span><input value={form.fleetSize} inputMode="numeric" onChange={(event) => update('fleetSize', event.target.value.replace(/\D/g, ''))} /></label>
            <label className="auth-field"><span>Service area *</span><input value={form.serviceArea} onChange={(event) => update('serviceArea', event.target.value)} /></label>
            {errors.logistics && <small className="field-error">{errors.logistics}</small>}
          </section>
        )}

        {form.logisticsType === 'Truck Driver' && (
          <section className="register-extra-section">
            <h2>Truck driver details</h2>
            <label className="auth-field"><span>Vehicle type *</span><Select value={form.vehicleType} onChange={(event) => update('vehicleType', event.target.value)}><option value="">Select vehicle</option><option>Pickup</option><option>Mini Truck</option><option>10T Truck</option><option>16T Truck</option></Select></label>
            <label className="auth-field"><span>Vehicle number *</span><input value={form.vehicleNumber} onChange={(event) => update('vehicleNumber', event.target.value.toUpperCase())} placeholder="MH-01-AB-1234" /></label>
            <label className="auth-field"><span>Capacity *</span><input value={form.capacity} onChange={(event) => update('capacity', event.target.value)} placeholder="e.g. 10 tonnes" /></label>
            <label className="auth-field"><span>Service area *</span><input value={form.serviceArea} onChange={(event) => update('serviceArea', event.target.value)} /></label>
            {errors.logistics && <small className="field-error">{errors.logistics}</small>}
          </section>
        )}

        {form.providerType === 'Manufacturer / Workshop' && (
          <section className="register-extra-section">
            <h2>Manufacturer / Workshop details</h2>
            <label className="auth-field"><span>Workshop name *</span><input value={form.workshopName} onChange={(event) => update('workshopName', event.target.value)} /></label>
            <label className="auth-field"><span>Production capacity *</span><input value={form.productionCapacity} onChange={(event) => update('productionCapacity', event.target.value)} placeholder="e.g. 240 units per month" /></label>
            <label className="auth-field"><span>Service area *</span><input value={form.serviceArea} onChange={(event) => update('serviceArea', event.target.value)} /></label>
            {errors.manufacturer && <small className="field-error">{errors.manufacturer}</small>}
          </section>
        )}

        {form.providerType === 'Contractor / Team' && (
          <section className="register-extra-section">
            <h2>Contractor / Team details</h2>
            <label className="auth-field"><span>Team size *</span><input value={form.teamSize} inputMode="numeric" onChange={(event) => update('teamSize', event.target.value.replace(/\D/g, ''))} /></label>
            <label className="auth-field"><span>Skills *</span><input value={form.skills} onChange={(event) => update('skills', event.target.value)} placeholder="Carpentry, painting, polishing..." /></label>
            <label className="auth-field"><span>Service area *</span><input value={form.serviceArea} onChange={(event) => update('serviceArea', event.target.value)} /></label>
            {errors.contractor && <small className="field-error">{errors.contractor}</small>}
          </section>
        )}

        <label className="auth-field"><span>Mobile number *</span><input value={form.mobile} inputMode="numeric" maxLength={10} onChange={(event) => update('mobile', event.target.value.replace(/\D/g, ''))} />{errors.mobile && <small className="field-error">{errors.mobile}</small>}</label>
        <label className="auth-field"><span>Email *</span><input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} />{errors.email && <small className="field-error">{errors.email}</small>}</label>
        <label className="auth-field"><span>Password *</span><div className="password-field"><input value={form.password} type={showPassword ? 'text' : 'password'} onChange={(event) => update('password', event.target.value)} /><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{errors.password && <small className="field-error">{errors.password}</small>}</label>
        <label className="auth-field"><span>Confirm password *</span><div className="password-field"><input value={form.confirmPassword} type={showPassword ? 'text' : 'password'} onChange={(event) => update('confirmPassword', event.target.value)} /></div>{errors.confirmPassword && <small className="field-error">{errors.confirmPassword}</small>}</label>
        <label className="auth-field"><span>City *</span><input value={form.city} onChange={(event) => update('city', event.target.value)} />{errors.city && <small className="field-error">{errors.city}</small>}</label>

        <label className="terms-row"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} /><span>I agree to the Terms & Privacy Policy</span></label>
        {errors.terms && <small className="field-error">{errors.terms}</small>}
        <Button type="submit" className="full">Create Account</Button>
        <p className="auth-register-link">Already registered? <Link to="/auth">Login</Link></p>
      </form>
    </div>
  )
}
