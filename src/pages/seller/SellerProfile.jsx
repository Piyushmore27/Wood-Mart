import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell, Building2, Camera, ChevronRight, CircleHelp, CreditCard, LogOut, Package, ClipboardList, Settings, ShoppingCart, Store, Trash2, Truck } from 'lucide-react'
import { useStore } from '../../store/useStore'
import LanguageSelector from '../../components/shared/LanguageSelector'
import Select from '../../components/ui/Select'

export default function SellerProfile() {
  const navigate = useNavigate()
  const {
    sellerProfile, updateSellerProfile, sellerVerification, setSellerVerification,
    sellerType, setSellerType, logout, deleteAccount, toast, inventory, enquiries, quotations, cart,
  } = useStore()
  const [view, setView] = useState('menu')
  const [draft, setDraft] = useState({ ...sellerProfile })
  const [errors, setErrors] = useState({})
  const [confirmDelete, setConfirmDelete] = useState(false)

  const isFarmer = draft.sellerType === 'Tree Owner/Farmer'

  const completion = useMemo(() => {
    const fields = ['ownerName', 'mobile', 'email', 'companyName', 'sellerType', 'address', 'state', 'city', 'pincode']
    if (!isFarmer) fields.push('gst', 'registrationDetails')
    return Math.round((fields.filter((key) => String(draft[key] || '').trim()).length / fields.length) * 100)
  }, [draft, isFarmer])

  const openEdit = () => {
    setDraft({ ...sellerProfile, sellerType: sellerType || sellerProfile.sellerType })
    setErrors({})
    setView('edit')
  }

  const save = () => {
    const next = {}
    if (!draft.ownerName.trim()) next.ownerName = 'Owner name is required'
    if (!/^\d{10}$/.test(draft.mobile)) next.mobile = 'Enter a valid 10-digit mobile number'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) next.email = 'Enter a valid email'
    if (!draft.address.trim()) next.address = 'Address is required'
    if (!draft.state.trim()) next.state = 'State is required'
    if (!draft.city.trim()) next.city = 'City is required'
    if (draft.pincode && !/^\d{6}$/.test(draft.pincode)) next.pincode = 'Enter a valid 6-digit pincode'
    if (!isFarmer) {
      if (!draft.companyName.trim()) next.companyName = 'Company name is required'
      if (!draft.gst.trim()) next.gst = 'GST number is required'
      if (!draft.registrationDetails.trim()) next.registrationDetails = 'Registration details are required'
      if (!draft.documents?.length) next.documents = 'Upload at least one business document'
    }
    setErrors(next)
    if (Object.keys(next).length) return
    updateSellerProfile(draft)
    setSellerType(draft.sellerType)
    toast('Seller profile saved')
    setSellerVerification(sellerVerification === 'Rejected' ? 'Pending' : sellerVerification)
    setView('menu')
  }

  const onFile = (event) => {
    const files = Array.from(event.target.files || [])
    setDraft({ ...draft, documents: files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) })) })
  }

  const signOut = () => {
    logout()
    navigate('/', { replace: true })
  }

  if (view === 'edit') {
    return (
      <div className="phone-page profile-page">
        <header className="profile-header"><button onClick={() => setView('menu')}><ArrowLeft size={20} /></button><h1>Store Profile</h1><span /></header>
        <main className="profile-edit-page">
          <div className="completion-wrap"><div><span>Profile completion</span><strong>{completion}%</strong></div><div className="completion-track"><i style={{ width: `${completion}%` }} /></div></div>
          <div className="profile-photo seller-photo">
            {draft.logo ? <img src={draft.logo} alt="" /> : <div><Store size={28} /></div>}
            <button type="button" aria-label="Change store logo" onClick={() => document.getElementById('seller-logo-input')?.click()}><Camera size={14} /></button>
            <input id="seller-logo-input" type="file" accept="image/*" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) setDraft({ ...draft, logo: URL.createObjectURL(file) }) }} />
          </div>
          <h2>Owner Details</h2>
          <label><span>Owner name *</span><input value={draft.ownerName} onChange={(event) => setDraft({ ...draft, ownerName: event.target.value })} />{errors.ownerName && <small className="field-error">{errors.ownerName}</small>}</label>
          <label><span>Mobile number *</span><input value={draft.mobile} inputMode="numeric" maxLength={10} onChange={(event) => setDraft({ ...draft, mobile: event.target.value.replace(/\D/g, '') })} />{errors.mobile && <small className="field-error">{errors.mobile}</small>}</label>
          <label><span>Email *</span><input type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />{errors.email && <small className="field-error">{errors.email}</small>}</label>
          <h2>Business Details</h2>
          <label><span>Seller type *</span><Select value={draft.sellerType} onChange={(event) => setDraft({ ...draft, sellerType: event.target.value })}><option>Tree Owner/Farmer</option><option>Service Provider</option><option>Transporter</option><option>Furniture Manufacturer</option><option>Interior Contractor</option><option>Recycler</option></Select></label>
          {!isFarmer && <label><span>Company name *</span><input value={draft.companyName} onChange={(event) => setDraft({ ...draft, companyName: event.target.value })} />{errors.companyName && <small className="field-error">{errors.companyName}</small>}</label>}
          {isFarmer && <label><span>Company name (optional)</span><input value={draft.companyName} onChange={(event) => setDraft({ ...draft, companyName: event.target.value })} /></label>}
          <label><span>Description</span><textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} /></label>
          <label><span>Years in business</span><input value={draft.yearsInBusiness} inputMode="numeric" onChange={(event) => setDraft({ ...draft, yearsInBusiness: event.target.value.replace(/\D/g, '') })} /></label>
          {!isFarmer && <><label><span>GST number *</span><input value={draft.gst} onChange={(event) => setDraft({ ...draft, gst: event.target.value.toUpperCase() })} />{errors.gst && <small className="field-error">{errors.gst}</small>}</label><label><span>Registration details *</span><input value={draft.registrationDetails} onChange={(event) => setDraft({ ...draft, registrationDetails: event.target.value })} />{errors.registrationDetails && <small className="field-error">{errors.registrationDetails}</small>}</label><label><span>Business documents *</span><input type="file" accept=".pdf,image/*" multiple onChange={onFile} />{errors.documents && <small className="field-error">{errors.documents}</small>}</label>{draft.documents?.map((document) => <div className="document-preview" key={document.name}>{document.url && document.url.match(/\.(jpg|png|jpeg)$/i) ? <img src={document.url} alt="" /> : <Building2 size={18} />}<span>{document.name}</span></div>)}</>}
          {isFarmer && <><label><span>GST number (optional)</span><input value={draft.gst} onChange={(event) => setDraft({ ...draft, gst: event.target.value.toUpperCase() })} /></label><label><span>Registration details (optional)</span><input value={draft.registrationDetails} onChange={(event) => setDraft({ ...draft, registrationDetails: event.target.value })} /></label></>}
          <h2>Address & Service Area</h2>
          <label><span>Address *</span><input value={draft.address} onChange={(event) => setDraft({ ...draft, address: event.target.value })} />{errors.address && <small className="field-error">{errors.address}</small>}</label>
          <label><span>State *</span><input value={draft.state} onChange={(event) => setDraft({ ...draft, state: event.target.value })} />{errors.state && <small className="field-error">{errors.state}</small>}</label>
          <label><span>City *</span><input value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} />{errors.city && <small className="field-error">{errors.city}</small>}</label>
          <label><span>Pincode</span><input value={draft.pincode} inputMode="numeric" maxLength={6} onChange={(event) => setDraft({ ...draft, pincode: event.target.value.replace(/\D/g, '') })} />{errors.pincode && <small className="field-error">{errors.pincode}</small>}</label>
          <label><span>Warehouse location</span><input value={draft.warehouseLocation} onChange={(event) => setDraft({ ...draft, warehouseLocation: event.target.value })} /></label>
          <label><span>Service area</span><input value={draft.serviceArea} onChange={(event) => setDraft({ ...draft, serviceArea: event.target.value })} /></label>
          <div className="profile-action-row"><button type="button" onClick={() => setView('menu')}>Cancel</button><button type="button" className="profile-save" onClick={save}>Save</button></div>
        </main>
      </div>
    )
  }

  if (view === 'notifications') {
    return (
      <div className="phone-page profile-page">
        <header className="profile-header"><button onClick={() => setView('menu')}><ArrowLeft size={20} /></button><h1>Notifications</h1><button><Settings size={18} /></button></header>
        <main className="notification-list">{[['New buyer enquiry','A buyer requested 50 cu ft of teak wood.','30m'],['Quotation accepted','Rahul Mehta accepted your latest quotation.','1d'],['Payment verified','Payment for order ORD-48271 is confirmed.','1d'],['Inventory alert','Marine plywood stock is running low.','2d']].map(([title, copy, time]) => <article key={title}><div><Bell size={16} /></div><section><strong>{title}</strong><p>{copy}</p></section><span>{time}</span></article>)}</main>
      </div>
    )
  }

  return (
    <div className="phone-page profile-page">
      <header className="profile-header"><button onClick={() => navigate(-1)}><ArrowLeft size={20} /></button><h1>Store Profile</h1><span /></header>
      <main className="profile-menu">
        <button className="profile-summary" onClick={openEdit}>
          <div className="profile-photo-small seller-photo">{sellerProfile.logo ? <img src={sellerProfile.logo} alt="" /> : <div><Store size={24} /></div>}<span><Camera size={11} /></span></div>
          <section><strong>{sellerProfile.companyName || sellerProfile.ownerName}</strong><span>{sellerProfile.email}</span></section>
        </button>
        <div className={`verification-banner ${sellerVerification.toLowerCase()}`}>
          <strong>{sellerVerification === 'Approved' ? 'Verified Seller' : sellerVerification === 'Rejected' ? 'Verification Rejected' : 'Verification Pending'}</strong>
          <span>{sellerVerification === 'Approved' ? 'Your store can receive and publish listings.' : sellerVerification === 'Rejected' ? 'Update documents and resubmit verification.' : 'Your account is awaiting verification.'}</span>
          {sellerVerification === 'Pending' && <button onClick={() => { setSellerVerification('Approved'); toast('Demo seller verification approved') }}>Approve demo verification</button>}
          {sellerVerification === 'Rejected' && <button onClick={() => { setSellerVerification('Pending'); openEdit() }}>Resubmit</button>}
        </div>
        <div className="completion-wrap seller-completion"><div><span>Profile completion</span><strong>{completion}%</strong></div><div className="completion-track"><i style={{ width: `${completion}%` }} /></div></div>
        <div className="profile-menu-list">
          <button onClick={openEdit}><Building2 size={18} /><span>Store Profile</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/seller/inventory')}><Package size={18} /><span>My Products / Catalogue ({inventory.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/seller/enquiries')}><ClipboardList size={18} /><span>Leads / Enquiries ({enquiries.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/seller/quotations')}><CreditCard size={18} /><span>Quotations ({quotations.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/seller/analytics')}><CreditCard size={18} /><span>Subscription</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('notifications')}><Bell size={18} /><span>Notifications</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/seller/orders')}><Truck size={18} /><span>Order Management</span><ChevronRight size={17} /></button>
          <button onClick={() => navigate('/cart')}><ShoppingCart size={18} /><span>My Cart ({cart.length})</span><ChevronRight size={17} /></button>
          <button onClick={() => setView('edit')}><Settings size={18} /><span>Settings</span><ChevronRight size={17} /></button>
          <LanguageSelector variant="seller" />
          <button onClick={() => toast('Demo bank: HDFC Bank ·••• 4821')}><CreditCard size={18} /><span>Bank details</span><ChevronRight size={17} /></button>
          <button onClick={() => toast('Password change link sent')}><Settings size={18} /><span>Change password</span><ChevronRight size={17} /></button>
          <button onClick={signOut} className="logout"><LogOut size={18} /><span>Logout</span><ChevronRight size={17} /></button>
        </div>
        <section className="profile-menu-list delete-account-card seller-delete">
          <button className="delete-account" type="button" onClick={() => setConfirmDelete(true)}><i><Trash2 size={17} /></i><span>Delete Account</span><ChevronRight size={17} /></button>
        </section>
        {confirmDelete && <div className="confirm-overlay"><div><strong>Delete seller account?</strong><p>This removes your local account and listing data.</p><div><button onClick={() => setConfirmDelete(false)}>Cancel</button><button className="danger" onClick={() => { deleteAccount(); navigate('/landing') }}>Delete Account</button></div></div></div>}
      </main>
    </div>
  )
}
