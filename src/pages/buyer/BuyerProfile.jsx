import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calculator, Camera, ChevronRight, Heart, HelpCircle, Languages, LogOut, MapPin, MessageCircle, PackageCheck, Pencil, ShieldCheck, ShoppingCart, Smartphone, Trash2, Users } from 'lucide-react'
import { useStore } from '../../store/useStore'
import LanguageSelector from '../../components/shared/LanguageSelector'

export default function BuyerProfile() {
  const navigate = useNavigate()
  const { buyerProfile, updateBuyerProfile, logout, deleteAccount, toast, orders, enquiries, quotations, wishlist, cart } = useStore()
  const [view, setView] = useState('menu')
  const [draft, setDraft] = useState({ ...buyerProfile })
  const [errors, setErrors] = useState({})
  const [confirmDelete, setConfirmDelete] = useState(false)

  const completion = useMemo(() => {
    const fields = ['name', 'mobile', 'email', 'buyerType', 'state', 'city', 'address', 'pincode']
    return Math.round((fields.filter((key) => String(draft[key] || '').trim()).length / fields.length) * 100)
  }, [draft])

  const openEdit = () => {
    setDraft({ ...buyerProfile })
    setErrors({})
    setView('edit')
  }

  const save = () => {
    const next = {}
    if (!draft.name.trim()) next.name = 'Name is required'
    if (!/^\d{10}$/.test(draft.mobile)) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) next.email = 'Enter a valid email'
    if (!draft.state.trim()) next.state = 'State is required'
    if (!draft.city.trim()) next.city = 'City is required'
    if (!draft.address.trim()) next.address = 'Address is required'
    if (draft.pincode && !/^\d{6}$/.test(draft.pincode)) next.pincode = 'Enter a valid 6-digit pincode'
    setErrors(next)
    if (Object.keys(next).length) return
    updateBuyerProfile(draft)
    toast('Buyer profile saved')
    setView('menu')
  }

  const onPhoto = (event) => {
    const file = event.target.files?.[0]
    if (file) setDraft({ ...draft, photo: URL.createObjectURL(file) })
  }

  const signOut = () => {
    logout()
    navigate('/', { replace: true })
  }

  const subViews = {
    mobile: ['Change Mobile Number', 'Enter your new 10-digit mobile number.'],
    addresses: ['Manage Addresses', 'Add or update your saved delivery addresses.'],
    notifications: ['Notification Settings', 'Choose which order, quote and enquiry alerts you receive.'],
    help: ['Help & Support', 'Get help with orders, payments, products and account recovery.'],
    complaints: ['Complaints', 'Raise a complaint and track its resolution.'],
    terms: ['Terms & Privacy', 'Review WoodMart terms, data use and privacy policy.'],
  }

  if (view !== 'menu' && view !== 'edit') {
    const [title, copy] = subViews[view]
    return (
      <div className="phone-page buyer-profile-page">
        <header className="buyer-profile-header compact-profile-header"><button onClick={() => setView('menu')}><ArrowLeft size={20} /></button><h1>{title}</h1><span /></header>
        <main className="buyer-profile-edit profile-subview"><h2>{title}</h2><p>{copy}</p>
          {view === 'notifications' ? (
            <div className="settings-list">
              {['Order updates', 'Enquiry replies', 'Quotation updates', 'Marketplace offers'].map((label) => <label key={label}><span>{label}</span><input type="checkbox" defaultChecked /></label>)}
            </div>
          ) : <label><span>{view === 'mobile' ? 'Mobile number' : 'Details'}</span><input placeholder={view === 'mobile' ? '9876543210' : 'Enter details'} /></label>}
          <button className="buyer-profile-save" onClick={() => { toast(`${title} updated`); setView('menu') }}>Save</button>
        </main>
      </div>
    )
  }

  if (view === 'edit') {
    return (
      <div className="phone-page buyer-profile-page">
        <header className="buyer-profile-header compact-profile-header"><button onClick={() => setView('menu')}><ArrowLeft size={20} /></button><h1>Edit Profile</h1><span /></header>
        <main className="buyer-profile-edit">
          <div className="completion-wrap"><div><span>Profile completion</span><strong>{completion}%</strong></div><div className="completion-track"><i style={{ width: `${completion}%` }} /></div></div>
          <label className="buyer-profile-photo">
            {draft.photo ? <img src={draft.photo} alt="" /> : <div>{draft.name?.[0] || 'B'}</div>}
            <button type="button" aria-label="Change photo" onClick={() => document.getElementById('buyer-photo-input')?.click()}><Camera size={14} /></button>
            <input id="buyer-photo-input" type="file" accept="image/*" onChange={onPhoto} hidden />
          </label>
          <h2>Basic Details</h2>
          <label><span>Full name *</span><input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />{errors.name && <small className="field-error">{errors.name}</small>}</label>
          <h2>Contact Details</h2>
          <label><span>Mobile number *</span><input value={draft.mobile} inputMode="numeric" maxLength={10} onChange={(event) => setDraft({ ...draft, mobile: event.target.value.replace(/\D/g, '') })} />{errors.mobile && <small className="field-error">{errors.mobile}</small>}</label>
          <label><span>Email *</span><input type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />{errors.email && <small className="field-error">{errors.email}</small>}</label>
          <h2>Buyer Details</h2>
          <label><span>Buyer type *</span><div className="gender-toggle"><button type="button" className={draft.buyerType === 'Individual' ? 'active' : ''} onClick={() => setDraft({ ...draft, buyerType: 'Individual' })}>Individual</button><button type="button" className={draft.buyerType === 'Business' ? 'active' : ''} onClick={() => setDraft({ ...draft, buyerType: 'Business' })}>Business</button></div></label>
          {draft.buyerType === 'Business' && <><label><span>Business name</span><input value={draft.businessName} onChange={(event) => setDraft({ ...draft, businessName: event.target.value })} /></label><label><span>GST number</span><input value={draft.gstNumber} onChange={(event) => setDraft({ ...draft, gstNumber: event.target.value.toUpperCase() })} /></label></>}
          <label><span>State *</span><input value={draft.state} onChange={(event) => setDraft({ ...draft, state: event.target.value })} />{errors.state && <small className="field-error">{errors.state}</small>}</label>
          <label><span>City *</span><input value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} />{errors.city && <small className="field-error">{errors.city}</small>}</label>
          <label><span>Business/delivery address *</span><input value={draft.address} onChange={(event) => setDraft({ ...draft, address: event.target.value })} />{errors.address && <small className="field-error">{errors.address}</small>}</label>
          <label><span>Pincode</span><input value={draft.pincode} inputMode="numeric" maxLength={6} onChange={(event) => setDraft({ ...draft, pincode: event.target.value.replace(/\D/g, '') })} />{errors.pincode && <small className="field-error">{errors.pincode}</small>}</label>
          <div className="profile-action-row"><button type="button" onClick={() => setView('menu')}>Cancel</button><button type="button" className="buyer-profile-save" onClick={save}>Save</button></div>
        </main>
      </div>
    )
  }

  return (
    <div className="phone-page buyer-profile-page">
      <header className="buyer-profile-header"><button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button><span /></header>
      <main className="buyer-profile-content">
        <section className="buyer-profile-card">
          <div className="buyer-profile-avatar">{buyerProfile.photo ? <img src={buyerProfile.photo} alt="" /> : <div>{buyerProfile.name?.[0] || 'B'}</div>}</div>
          <strong>{buyerProfile.name}</strong><span className="buyer-profile-email">{buyerProfile.email}</span>
          <div className="completion-wrap card-completion"><div><span>Profile</span><strong>{completion}%</strong></div><div className="completion-track"><i style={{ width: `${completion}%` }} /></div></div>
          <button className="buyer-edit-profile" onClick={openEdit}><Pencil size={14} /> Edit Profile</button>
        </section>
        <section className="buyer-setting-card">
          <button onClick={() => navigate('/buyer/suppliers')}><i><Users size={17} /></i><span>Find suppliers</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/enquiries')}><i><MessageCircle size={17} /></i><span>My enquiries</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/quotations')}><i><Languages size={17} /></i><span>Compare quotes</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/calculator')}><i><Calculator size={17} /></i><span>Wood calculator</span><ChevronRight size={17} /></button>
        </section>
        <section className="buyer-setting-card">
          <button onClick={() => navigate('/buyer/orders')}><i><PackageCheck size={17} /></i><span>My Orders ({orders.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/enquiries')}><i><MessageCircle size={17} /></i><span>Enquiries ({enquiries.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/quotations')}><i><Languages size={17} /></i><span>Quotations ({quotations.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/wishlist')}><i><Heart size={17} /></i><span>Wishlist ({wishlist.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/buyer/cart')}><i><ShoppingCart size={17} /></i><span>Cart ({cart.length})</span><ChevronRight size={17} /></button>
        </section>
        <section className="buyer-setting-card">
          <button onClick={() => setView('mobile')}><i><Smartphone size={17} /></i><span>Change mobile number</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('addresses')}><i><MapPin size={17} /></i><span>Manage addresses</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('notifications')}><i><ShieldCheck size={17} /></i><span>Notification settings</span><ChevronRight size={17} /></button>
          <LanguageSelector variant="buyer" />
          <button onClick={() => setView('help')}><i><HelpCircle size={17} /></i><span>Help & Support</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('complaints')}><i><MessageCircle size={17} /></i><span>Complaints</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('terms')}><i><Languages size={17} /></i><span>Terms & Privacy</span><ChevronRight size={17} /></button>
        </section>
        <button className="buyer-profile-logout" onClick={signOut}><LogOut size={17} /><span>Logout</span></button>
        <section className="buyer-setting-card delete-account-card">
          <button className="delete-account" onClick={() => setConfirmDelete(true)}>
            <i><Trash2 size={17} /></i>
            <span>Delete Account</span>
            <ChevronRight size={17} />
          </button>
        </section>
        {confirmDelete && <div className="confirm-overlay"><div><strong>Delete account?</strong><p>This removes your local WoodMart account and saved cart data.</p><div><button onClick={() => setConfirmDelete(false)}>Cancel</button><button className="danger" onClick={() => { deleteAccount(); navigate('/landing') }}>Delete Account</button></div></div></div>}
      </main>
    </div>
  )
}
