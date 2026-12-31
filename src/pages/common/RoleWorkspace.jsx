import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, BarChart3, BriefcaseBusiness, CalendarCheck, CalendarDays, Camera, CheckCircle2, ClipboardList, Clock, Download, FileText, IndianRupee, Layers3, MapPin, MessageCircle, Mic, MicOff, Navigation, Package, Paperclip, Phone, PhoneOff, Plus, Search, Send, ShoppingCart, Store, UserRound, Users } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../../components/layout/Header'
import Select from '../../components/ui/Select'
import { useStore } from '../../store/useStore'
import LanguageSelector from '../../components/shared/LanguageSelector'
import oakDoorImage from '../../assets/solid-oak-door.png'
import teakPlanksImage from '../../assets/teak-wood-planks.png'
import marinePlywoodImage from '../../assets/marine-grade-plywood.png'
import sawmillImage from '../../assets/sawmill-processing.png'

const MANUFACTURER_TENDERS = [
  {
    id: 'MTN-401',
    title: 'Modular Flush Doors Batch',
    client: 'Apex Interiors',
    location: 'Lower Parel, Mumbai',
    distance: '18 km',
    spec: 'Teak Veneer Flush Doors · 120 units',
    budget: '₹3,60,000 - ₹4,10,000',
    suggestedAmount: 384000,
    deadline: '3 Jan 2027',
  },
  {
    id: 'MTN-402',
    title: 'Office Workstation Panels',
    client: 'Greenleaf Commercial',
    location: 'Andheri East, Mumbai',
    distance: '14 km',
    spec: 'Marine Ply Laminated · 85 sets',
    budget: '₹2,50,000 - ₹2,95,000',
    suggestedAmount: 272000,
    deadline: '5 Jan 2027',
  },
  {
    id: 'MTN-403',
    title: 'Custom Solid Oak Door Frames',
    client: 'Royal Woodcraft',
    location: 'Thane West',
    distance: '22 km',
    spec: 'Seasoned Oak Frames · 45 units',
    budget: '₹1,80,000 - ₹2,15,000',
    suggestedAmount: 198000,
    deadline: '6 Jan 2027',
  },
  {
    id: 'MTN-404',
    title: 'Hotel Wardrobe Carcasses',
    client: 'Horizon Hospitality',
    location: 'Vashi, Navi Mumbai',
    distance: '29 km',
    spec: 'BWR Plywood · 60 units',
    budget: '₹3,90,000 - ₹4,50,000',
    suggestedAmount: 420000,
    deadline: '8 Jan 2027',
  },
]

const INITIAL_CATALOGUE = [
  {
    id: 'CAT-101',
    sku: 'WM-FD-101',
    name: 'Teak Veneer Flush Door',
    category: 'Doors & Frames',
    image: oakDoorImage,
    rate: 3200,
    unit: 'per unit',
    moq: '20 units',
    leadTime: '7–10 days',
    material: 'BWR 710 Core · Burma Teak Veneer',
    finish: 'Matte PU Polish · Custom sizes',
    active: true,
    sampleReady: true,
  },
  {
    id: 'CAT-102',
    sku: 'WM-MP-204',
    name: 'CNC Modular Kitchen Shutters',
    category: 'Kitchen & Wardrobes',
    image: marinePlywoodImage,
    rate: 950,
    unit: 'per sq ft',
    moq: '100 sq ft',
    leadTime: '10–12 days',
    material: '18mm Marine Ply · Acrylic / Laminate',
    finish: '2mm PVC Edge Banded',
    active: true,
    sampleReady: true,
  },
  {
    id: 'CAT-103',
    sku: 'WM-WS-309',
    name: 'Acoustic Slatted Wall Panels',
    category: 'Modular Panels',
    image: teakPlanksImage,
    rate: 680,
    unit: 'per sq ft',
    moq: '150 sq ft',
    leadTime: '5–7 days',
    material: 'Kiln-Dried Ash & Teak · Felt Backed',
    finish: 'Natural Oil Finish',
    active: true,
    sampleReady: false,
  },
  {
    id: 'CAT-104',
    sku: 'WM-OF-412',
    name: 'Office Workstation Desk Modules',
    category: 'Office Furniture',
    image: sawmillImage,
    rate: 6400,
    unit: 'per seat',
    moq: '15 seats',
    leadTime: '12–14 days',
    material: '25mm Pre-Lam Particle / BWP Ply',
    finish: 'Cable Tray + Partition Included',
    active: true,
    sampleReady: true,
  },
]

const CATALOGUE_CATEGORIES = ['All', 'Doors & Frames', 'Kitchen & Wardrobes', 'Modular Panels', 'Office Furniture', 'Custom Joinery']

const QUOTATION_STATUSES = ['All', 'Sent', 'Viewed', 'Accepted', 'Rejected', 'Expired']

const INITIAL_MFG_ORDERS = [
  {
    id: 'MORD-7105',
    title: 'Modular Flush Doors Batch',
    client: 'Apex Interiors',
    phone: '+919876543201',
    address: '100ft Road, Indiranagar, Bengaluru',
    spec: 'Teak Veneer Flush Doors · 32mm BWR',
    quantity: '120 units',
    amount: 384000,
    orderDate: '31 Dec 2026',
    deadline: '10 Jan 2027',
    terms: '40% advance received, 60% on dispatch',
    completed: false,
    isNew: true,
    stageIndex: 2,
  },
  {
    id: 'MORD-7104',
    title: 'Office Workstation Panels',
    client: 'Greenleaf Commercial',
    phone: '+919876543202',
    address: 'ITPL Main Rd, Whitefield, Bengaluru',
    spec: 'Marine Ply Laminated · Matte Oak',
    quantity: '85 sets',
    amount: 272000,
    orderDate: '30 Dec 2026',
    deadline: '12 Jan 2027',
    terms: '50% advance, balance on delivery',
    completed: false,
    isNew: true,
    stageIndex: 1,
  },
  {
    id: 'MORD-7098',
    title: 'Custom Solid Oak Door Frames',
    client: 'Royal Woodcraft',
    phone: '+919876543203',
    address: '4th Block, Jayanagar, Bengaluru',
    spec: 'Seasoned Oak Frames · 8ft x 3.5ft',
    quantity: '45 units',
    amount: 198000,
    orderDate: '26 Dec 2026',
    deadline: '3 Jan 2027',
    terms: '50% advance, 50% on POD',
    completed: false,
    isNew: false,
    stageIndex: 3,
  },
  {
    id: 'MORD-7082',
    title: 'Acoustic Ash Wood Wall Slats',
    client: 'Studio Nine Bengaluru',
    phone: '+919876543204',
    address: '6th Block, Koramangala, Bengaluru',
    spec: 'Kiln-Dried Ash Slats · Natural Polish',
    quantity: '500 sq ft',
    amount: 115000,
    orderDate: '18 Dec 2026',
    deadline: '28 Dec 2026',
    terms: '100% paid on delivery',
    completed: true,
    isNew: false,
    stageIndex: 4,
  },
  {
    id: 'MORD-7075',
    title: 'Hotel Wardrobe Carcasses',
    client: 'Horizon Hospitality',
    phone: '+919876543205',
    address: 'Electronic City Phase 1, Bengaluru',
    spec: 'BWR 710 Plywood · CNC Edge Banded',
    quantity: '60 units',
    amount: 420000,
    orderDate: '12 Dec 2026',
    deadline: '22 Dec 2026',
    terms: '100% settled',
    completed: true,
    isNew: false,
    stageIndex: 4,
  },
]

const TEAM_MEMBERS = [
  { id: 'tm-1', name: 'Raju Carpenter', photo: 'RC', rate: '₹800/day · Available', phone: '+919876541101' },
  { id: 'tm-2', name: 'Vikram Painter', photo: 'VP', rate: '₹700/day · Available', phone: '+919876541102' },
  { id: 'tm-3', name: 'Sunil Polisher', photo: 'SP', rate: '₹750/day · Available', phone: '+919876541103' },
  { id: 'tm-4', name: 'Mahesh Helper', photo: 'MH', rate: '₹600/day · Available', phone: '+919876541104' },
]

export default function RoleWorkspace() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, toast, cart, manufacturerQuotations, sendManufacturerQuotation } = useStore()
  const segment = location.pathname.split('/')[1]
  const view = location.pathname.split('/').pop()
  const isManufacturer = segment === 'manufacturer'
  const roleName = isManufacturer ? 'Manufacturer / Workshop' : 'Contractor / Team'

  const [editingProfile, setEditingProfile] = useState(false)
  const [workspaceProfile, setWorkspaceProfile] = useState({
    mfgName: 'Bommasandra Modular Works',
    workshop: 'Bommasandra, Bengaluru',
    capacity: '240 units per month',
    documents: 'GST and workshop licence verified',
    teamName: 'SkillCraft Carpentry Team',
    teamSize: '18 skilled members',
    serviceArea: 'Whitefield & Bengaluru',
    dailyCapacity: '3 active projects',
  })
  const [mfgQuoteTab, setMfgQuoteTab] = useState(location.state?.tender ? 'create' : 'list')
  const [mfgOrders, setMfgOrders] = useState(INITIAL_MFG_ORDERS)
  const [mfgOrderFilter, setMfgOrderFilter] = useState('All')
  const [selectedMfgOrderId, setSelectedMfgOrderId] = useState(null)
  const [catalogue, setCatalogue] = useState(INITIAL_CATALOGUE)
  const [catCategory, setCatCategory] = useState('All')
  const [catQuery, setCatQuery] = useState('')
  const [showAddCat, setShowAddCat] = useState(false)
  const [catForm, setCatForm] = useState({
    name: '',
    sku: '',
    category: 'Doors & Frames',
    image: '',
    rate: '',
    unit: 'per unit',
    moq: '20 units',
    leadTime: '7–10 days',
    material: '',
    finish: '',
  })
  const [mfgStatusFilter, setMfgStatusFilter] = useState('All')
  const [mfgQuoteForm, setMfgQuoteForm] = useState({
    tenderTitle: location.state?.tender?.title || '',
    client: location.state?.tender?.client || '',
    location: location.state?.tender?.location || '',
    spec: location.state?.tender?.spec || '',
    amount: location.state?.tender?.suggestedAmount || 180000,
    timeline: '10-12 days',
    terms: '40% advance on order confirmation, 60% on dispatch.',
  })

  useEffect(() => {
    if (location.state?.tender) {
      const t = location.state.tender
      setMfgQuoteTab('create')
      setMfgQuoteForm({
        tenderTitle: t.title,
        client: t.client,
        location: t.location,
        spec: t.spec,
        amount: t.suggestedAmount || 180000,
        timeline: '10-12 days',
        terms: '40% advance on order confirmation, 60% on dispatch.',
      })
    }
  }, [location.state])

  const [commScreen, setCommScreen] = useState(null) // 'group-chat' | 'group-call' | null
  const [groupInput, setGroupInput] = useState('')
  const [groupMessages, setGroupMessages] = useState([
    { id: 1, sender: 'Raju Carpenter', from: 'them', text: 'Morning team! Starting teak door frame fitting at Bandra site.', time: '09:15 AM' },
    { id: 2, sender: 'Vikram Painter', from: 'them', text: 'Primer coat is done on the living room panels.', time: '09:42 AM' },
    { id: 3, sender: 'Sunil Polisher', from: 'them', text: 'Need 2 more tins of melamine polish by afternoon.', time: '10:05 AM' },
    { id: 4, sender: 'Mahesh Helper', from: 'them', text: 'On my way to pick up the hardware from the godown.', time: '10:18 AM' },
  ])
  const [isMuted, setIsMuted] = useState(false)
  const [callSeconds, setCallSeconds] = useState(0)
  const groupEndRef = useRef(null)

  useEffect(() => {
    setCommScreen(null)
  }, [location.pathname])

  useEffect(() => {
    if (commScreen === 'group-chat') {
      groupEndRef.current?.scrollIntoView({ block: 'end' })
    }
  }, [commScreen, groupMessages])

  useEffect(() => {
    if (commScreen !== 'group-call') {
      setCallSeconds(0)
      setIsMuted(false)
      return
    }
    const timer = window.setInterval(() => setCallSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(timer)
  }, [commScreen])

  const sendGroupMessage = (e) => {
    e.preventDefault()
    if (!groupInput.trim()) return
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setGroupMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'You (Kumar Build Team)', from: 'me', text: groupInput.trim(), time: now },
    ])
    setGroupInput('')
  }

  const formatCallTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0')
    const s = String(secs % 60).padStart(2, '0')
    return `${m}:${s}`
  }

  const earnings = [
    { name:'Mon', value:18 }, { name:'Tue', value:24 }, { name:'Wed', value:21 },
    { name:'Thu', value:32 }, { name:'Fri', value:38 },
  ]

  if (!isManufacturer && commScreen === 'group-chat') {
    return (
      <div className="phone-page chat-page">
        <header className="chat-header">
          <button className="chat-back" type="button" aria-label="Go back" onClick={() => setCommScreen(null)}>
            <ArrowLeft size={21} />
          </button>
          <div className="chat-avatar"><Users size={18} /></div>
          <div className="chat-contact">
            <div><strong>Kumar Build Team</strong></div>
            <small><i /> 5 members · Group Chat</small>
          </div>
          <button className="chat-call" type="button" aria-label="Start group call" onClick={() => setCommScreen('group-call')}>
            <Phone size={19} />
          </button>
        </header>

        <main className="chat-messages" aria-live="polite">
          <div className="chat-day"><span>Today</span></div>
          {groupMessages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.from}`}>
              <b className="group-chat-sender">{msg.sender}</b>
              <p>{msg.text}</p>
              <small>{msg.time}</small>
            </div>
          ))}
          <div ref={groupEndRef} />
        </main>

        <form className="chat-compose" onSubmit={sendGroupMessage}>
          <button className="chat-attach" type="button" aria-label="Attach file" onClick={() => toast('Attachment picker opened')}>
            <Paperclip size={18} />
          </button>
          <input
            value={groupInput}
            onChange={(e) => setGroupInput(e.target.value)}
            placeholder="Message team group..."
            aria-label="Group message"
          />
          <button className="chat-send" type="submit" aria-label="Send group message">
            <Send size={18} />
          </button>
        </form>
      </div>
    )
  }

  if (!isManufacturer && commScreen === 'group-call') {
    const participants = [
      { id: 'me', name: 'You (Team Lead)', photo: 'KB', status: isMuted ? 'Muted' : 'Speaking' },
      ...TEAM_MEMBERS.map((m) => ({ id: m.id, name: m.name, photo: m.photo, status: 'Connected' })),
    ]
    return (
      <div className="phone-page group-call-page">
        <header className="group-call-header">
          <button type="button" onClick={() => setCommScreen(null)} aria-label="Minimize call"><ArrowLeft size={20} /></button>
          <div>
            <strong>Kumar Build Team</strong>
            <small>Group Call · {formatCallTime(callSeconds)}</small>
          </div>
          <span className="group-call-badge">Demo</span>
        </header>

        <main className="group-call-grid">
          {participants.map((p) => (
            <article className="group-call-tile" key={p.id}>
              <div className="group-call-avatar">{p.photo}</div>
              <strong>{p.name}</strong>
              <small>{p.status}</small>
            </article>
          ))}
        </main>

        <footer className="group-call-controls">
          <button type="button" className={isMuted ? 'muted' : ''} onClick={() => setIsMuted((m) => !m)}>
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
          <button type="button" className="end-call" onClick={() => { setCommScreen(null); toast('Group call ended') }}>
            <PhoneOff size={20} />
            <span>End Call</span>
          </button>
        </footer>
      </div>
    )
  }

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title={`${roleName} Profile`} back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card"><div className="role-profile-avatar"><span>{isManufacturer ? 'MW' : 'CT'}</span></div><strong>{isManufacturer ? workspaceProfile.mfgName : workspaceProfile.teamName}</strong><small>{roleName}</small></section>
          {editingProfile ? (
            <form
              className="quotation-form"
              onSubmit={(e) => {
                e.preventDefault()
                setEditingProfile(false)
                toast(`${roleName} profile updated`)
              }}
            >
              <div className="quotation-form-heading"><h2>Edit {isManufacturer ? 'workshop' : 'team'} profile</h2><span>Saved locally</span></div>
              {isManufacturer ? (
                <>
                  <label className="quotation-full-field"><span>Workshop name</span><input value={workspaceProfile.mfgName} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, mfgName: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Location</span><input value={workspaceProfile.workshop} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, workshop: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Monthly capacity</span><input value={workspaceProfile.capacity} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, capacity: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Documents</span><input value={workspaceProfile.documents} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, documents: e.target.value })} /></label>
                </>
              ) : (
                <>
                  <label className="quotation-full-field"><span>Team name</span><input value={workspaceProfile.teamName} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, teamName: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Team size</span><input value={workspaceProfile.teamSize} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, teamSize: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Service area</span><input value={workspaceProfile.serviceArea} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, serviceArea: e.target.value })} /></label>
                  <label className="quotation-full-field"><span>Daily capacity</span><input value={workspaceProfile.dailyCapacity} onChange={(e) => setWorkspaceProfile({ ...workspaceProfile, dailyCapacity: e.target.value })} /></label>
                </>
              )}
              <div className="profile-action-row">
                <button type="button" onClick={() => setEditingProfile(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          ) : (
            <>
              <section className="logistics-settings-card">
                {isManufacturer ? <>
                  <button type="button"><i><Store size={17} /></i><span><strong>Workshop</strong><small>{workspaceProfile.workshop}</small></span></button>
                  <button type="button"><i><Package size={17} /></i><span><strong>Capacity</strong><small>{workspaceProfile.capacity}</small></span></button>
                  <button type="button"><i><ClipboardList size={17} /></i><span><strong>Documents</strong><small>{workspaceProfile.documents}</small></span></button>
                </> : <>
                  <button type="button"><i><Users size={17} /></i><span><strong>Team size</strong><small>{workspaceProfile.teamSize}</small></span></button>
                  <button type="button"><i><Store size={17} /></i><span><strong>Service area</strong><small>{workspaceProfile.serviceArea}</small></span></button>
                  <button type="button"><i><BriefcaseBusiness size={17} /></i><span><strong>Daily capacity</strong><small>{workspaceProfile.dailyCapacity}</small></span></button>
                </>}
                <button type="button" onClick={() => navigate('/cart')}><i><ShoppingCart size={17} /></i><span><strong>My Cart ({cart.length})</strong><small>View saved products & checkout</small></span></button>
                <LanguageSelector variant="logistics" />
              </section>
              <div className="profile-action-row"><button type="button" onClick={() => setEditingProfile(true)}>Edit profile</button><button type="button" onClick={() => toast('Documents verified')}>Documents</button></div>
            </>
          )}
          <button className="buyer-profile-logout" onClick={() => { logout(); navigate('/', { replace: true }) }}>Logout</button>
        </main>
      </div>
    )
  }

  if (isManufacturer && view === 'tenders') {
    return (
      <div className="phone-page logistics-page">
        <Header title="Nearby Tenders" subtitle="Open workshop & bulk tenders nearby" back />
        <main className="page-content">
          {MANUFACTURER_TENDERS.map((tender) => (
            <section className="logistics-list-card tender-card" key={tender.id}>
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">{tender.id} · {tender.client}</span>
                  <strong>{tender.title}</strong>
                </div>
                <span className="logistics-status">{tender.distance}</span>
              </div>
              <div className="tender-meta-grid">
                <div><MapPin size={13} /><span>{tender.location}</span></div>
                <div><Package size={13} /><span>{tender.spec}</span></div>
                <div><IndianRupee size={13} /><span>Budget: {tender.budget}</span></div>
                <div><CalendarDays size={13} /><span>Deadline: {tender.deadline}</span></div>
              </div>
              <div className="logistics-actions">
                <button type="button" onClick={() => navigate(`/chat?name=${encodeURIComponent(tender.client)}`)}>Ask client</button>
                <button type="button" className="btn btn-primary" onClick={() => navigate('/manufacturer/quotations', { state: { tender } })}><Send size={15} /> Send Quotation</button>
              </div>
            </section>
          ))}
        </main>
      </div>
    )
  }

  if (isManufacturer && view === 'quotations') {
    const filteredMfgQuotes = mfgStatusFilter === 'All'
      ? manufacturerQuotations
      : manufacturerQuotations.filter((q) => q.status === mfgStatusFilter)

    const submitMfgQuote = (e) => {
      e.preventDefault()
      if (!mfgQuoteForm.tenderTitle.trim() || !mfgQuoteForm.spec.trim() || !Number(mfgQuoteForm.amount)) {
        toast('Please enter tender title, product spec, and quote amount', 'error')
        return
      }
      sendManufacturerQuotation({
        tenderTitle: mfgQuoteForm.tenderTitle.trim(),
        client: mfgQuoteForm.client.trim() || 'Direct Client',
        location: mfgQuoteForm.location.trim() || 'Mumbai',
        spec: mfgQuoteForm.spec.trim(),
        amount: Number(mfgQuoteForm.amount),
        timeline: mfgQuoteForm.timeline,
        terms: mfgQuoteForm.terms,
      })
      toast('Quotation sent to client')
      setMfgStatusFilter('All')
      setMfgQuoteTab('list')
    }

    return (
      <div className="phone-page logistics-page">
        <Header title="Workshop Quotations" subtitle="Create & track production quotes" back />
        <main className="page-content">
          <div className="filter-chips">
            <button type="button" className={mfgQuoteTab === 'list' ? 'active' : ''} onClick={() => setMfgQuoteTab('list')}>My Quotations ({manufacturerQuotations.length})</button>
            <button type="button" className={mfgQuoteTab === 'create' ? 'active' : ''} onClick={() => setMfgQuoteTab('create')}>+ Create Quotation</button>
          </div>

          {mfgQuoteTab === 'create' ? (
            <form onSubmit={submitMfgQuote} className="quotation-form">
              <div className="quotation-form-heading"><h2>Send workshop quotation</h2><span>INR</span></div>
              <label className="quotation-full-field">
                <span>Tender / Batch title</span>
                <input placeholder="e.g. Modular Flush Doors Batch" value={mfgQuoteForm.tenderTitle} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, tenderTitle: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Client / Company</span>
                <input placeholder="e.g. Apex Interiors" value={mfgQuoteForm.client} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, client: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Delivery location</span>
                <input placeholder="e.g. Lower Parel, Mumbai" value={mfgQuoteForm.location} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, location: e.target.value })} />
              </label>
              <div className="quotation-fields">
                <label>
                  <span><IndianRupee size={14} /> Total quote (₹)</span>
                  <input type="number" min="0" value={mfgQuoteForm.amount} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, amount: e.target.value })} />
                </label>
                <label>
                  <span><CalendarDays size={14} /> Production time</span>
                  <input value={mfgQuoteForm.timeline} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, timeline: e.target.value })} />
                </label>
              </div>
              <label className="quotation-full-field">
                <span>Product specification & quantity</span>
                <input placeholder="e.g. Teak Veneer Flush Doors · 120 units" value={mfgQuoteForm.spec} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, spec: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Payment & warranty terms</span>
                <textarea value={mfgQuoteForm.terms} onChange={(e) => setMfgQuoteForm({ ...mfgQuoteForm, terms: e.target.value })} />
              </label>
              <button type="submit" className="quotation-submit"><Send size={17} /> Send Quotation</button>
            </form>
          ) : (
            <>
              <div className="filter-chips">
                {QUOTATION_STATUSES.map((status) => (
                  <button key={status} type="button" className={mfgStatusFilter === status ? 'active' : ''} onClick={() => setMfgStatusFilter(status)}>{status}</button>
                ))}
              </div>
              {filteredMfgQuotes.length ? filteredMfgQuotes.map((q) => (
                <section className="logistics-list-card tender-card" key={q.id}>
                  <div className="tender-card-head">
                    <div>
                      <span className="tender-id">{q.id} · {q.client}</span>
                      <strong>{q.tenderTitle}</strong>
                    </div>
                    <span className={`quote-status-badge status-${q.status.toLowerCase()}`}>{q.status}</span>
                  </div>
                  <div className="tender-meta-grid">
                    <div><MapPin size={13} /><span>{q.location}</span></div>
                    <div><Package size={13} /><span>{q.spec}</span></div>
                    <div><IndianRupee size={13} /><span>Quoted: ₹{Number(q.amount).toLocaleString('en-IN')}</span></div>
                    <div><CalendarDays size={13} /><span>Lead time: {q.timeline}</span></div>
                  </div>
                </section>
              )) : (
                <div className="quotation-history-empty"><p>No quotations with status "{mfgStatusFilter}".</p></div>
              )}
            </>
          )}
        </main>
      </div>
    )
  }

  if (isManufacturer && view === 'orders') {
    const selectedOrder = mfgOrders.find((o) => o.id === selectedMfgOrderId)

    const downloadInvoice = (order) => {
      const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>Invoice ${order.id}</title>
<style>body{font-family:Arial,sans-serif;padding:32px;color:#222;max-width:640px;margin:auto}h1{color:#8C021C;margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:20px 0}th,td{border:1px solid #ddd;padding:10px;text-align:left}th{background:#f7f4ef}</style>
</head><body>
<h1>${workspaceProfile.mfgName}</h1>
<p>${workspaceProfile.workshop} · WoodMart Verified Manufacturer</p><hr/>
<p><strong>Invoice / Order ID:</strong> ${order.id}<br/>
<strong>Order Date:</strong> ${order.orderDate}<br/>
<strong>Status:</strong> ${order.completed ? 'Completed' : 'In Production'}</p>
<p><strong>Billed To:</strong> ${order.client}<br/>
<strong>Address:</strong> ${order.address}<br/>
<strong>Phone:</strong> ${order.phone}</p>
<table><thead><tr><th>Item</th><th>Specification</th><th>Qty</th><th>Amount (INR)</th></tr></thead>
<tbody><tr><td>${order.title}</td><td>${order.spec}</td><td>${order.quantity}</td><td>₹${order.amount.toLocaleString('en-IN')}</td></tr></tbody></table>
<p><strong>Terms:</strong> ${order.terms}</p>
<h3 style="text-align:right">Total: ₹${order.amount.toLocaleString('en-IN')}</h3>
</body></html>`
      const blob = new Blob([html], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Invoice-${order.id}.html`
      a.click()
      URL.revokeObjectURL(url)
      toast(`Invoice ${order.id} downloaded`)
    }

    const markOrderComplete = (orderId) => {
      setMfgOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, completed: true, isNew: false, stageIndex: 4 } : o))
      toast(`Order ${orderId} marked as completed`)
    }

    if (selectedOrder) {
      const stages = ['Sample approval', 'Material procurement', 'Production', 'Quality check', 'Dispatch & Completed']
      return (
        <div className="phone-page logistics-page">
          <Header title={`Order ${selectedOrder.id}`} back={() => setSelectedMfgOrderId(null)} />
          <main className="page-content">
            <section className="logistics-list-card tender-card">
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">{selectedOrder.id} · {selectedOrder.orderDate}</span>
                  <strong>{selectedOrder.title}</strong>
                </div>
                <span className={`quote-status-badge ${selectedOrder.completed ? 'status-accepted' : 'status-viewed'}`}>
                  {selectedOrder.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
              <div className="tender-meta-grid">
                <div><UserRound size={13} /><span>{selectedOrder.client}</span></div>
                <div><Package size={13} /><span>{selectedOrder.quantity}</span></div>
                <div><IndianRupee size={13} /><span>₹{selectedOrder.amount.toLocaleString('en-IN')}</span></div>
                <div><CalendarDays size={13} /><span>Due: {selectedOrder.deadline}</span></div>
              </div>
            </section>

            <section className="logistics-settings-card" style={{ marginBottom: 12 }}>
              <button type="button"><i><Package size={17} /></i><span><strong>Specification</strong><small>{selectedOrder.spec}</small></span></button>
              <button type="button"><i><MapPin size={17} /></i><span><strong>Delivery address</strong><small>{selectedOrder.address}</small></span></button>
              <button type="button"><i><FileText size={17} /></i><span><strong>Payment terms</strong><small>{selectedOrder.terms}</small></span></button>
            </section>

            <section style={{ marginBottom: 12 }}>
              <div className="section-heading"><div><span>PRODUCTION</span><h2>Order stages</h2></div></div>
              <div className="logistics-list-card">
                {stages.map((stage, index) => (
                  <button type="button" key={stage}>
                    <i>{index + 1}</i>
                    <span>
                      <strong>{stage}</strong>
                      <small>{selectedOrder.completed || index < selectedOrder.stageIndex ? 'Completed' : index === selectedOrder.stageIndex ? 'In progress' : 'Pending'}</small>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className="logistics-actions">
              <a href={`tel:${selectedOrder.phone}`}><Phone size={15} /> Call Client</a>
              <button type="button" onClick={() => downloadInvoice(selectedOrder)}><Download size={15} /> Download Invoice</button>
            </div>
            {!selectedOrder.completed && (
              <button type="button" className="btn btn-primary full" onClick={() => markOrderComplete(selectedOrder.id)}>
                <CheckCircle2 size={16} /> Mark as Complete
              </button>
            )}
          </main>
        </div>
      )
    }

    const filteredOrders = mfgOrderFilter === 'All'
      ? mfgOrders
      : mfgOrderFilter === 'Completed'
        ? mfgOrders.filter((o) => o.completed)
        : mfgOrders.filter((o) => !o.completed)

    return (
      <div className="phone-page logistics-page">
        <Header title="Workshop Orders" subtitle="New orders shown at top" back />
        <main className="page-content">
          <div className="filter-chips">
            {['All', 'Pending', 'Completed'].map((tab) => (
              <button key={tab} type="button" className={mfgOrderFilter === tab ? 'active' : ''} onClick={() => setMfgOrderFilter(tab)}>
                {tab} ({tab === 'All' ? mfgOrders.length : tab === 'Completed' ? mfgOrders.filter((o) => o.completed).length : mfgOrders.filter((o) => !o.completed).length})
              </button>
            ))}
          </div>

          {filteredOrders.map((order) => (
            <section className="logistics-list-card tender-card" key={order.id} onClick={() => setSelectedMfgOrderId(order.id)} style={{ cursor: 'pointer' }}>
              <div className="tender-card-head">
                <div>
                  <span className="tender-id">{order.id} · {order.orderDate}{order.isNew ? ' · NEW' : ''}</span>
                  <strong>{order.title}</strong>
                </div>
                <span className={`quote-status-badge ${order.completed ? 'status-accepted' : 'status-sent'}`}>
                  {order.completed ? 'Completed' : 'Not Completed'}
                </span>
              </div>
              <div className="tender-meta-grid">
                <div><UserRound size={13} /><span>{order.client}</span></div>
                <div><Package size={13} /><span>{order.quantity}</span></div>
                <div><IndianRupee size={13} /><span>₹{order.amount.toLocaleString('en-IN')}</span></div>
                <div><CalendarDays size={13} /><span>Due: {order.deadline}</span></div>
              </div>
            </section>
          ))}
        </main>
      </div>
    )
  }

  if (isManufacturer && view === 'catalogue') {
    const filteredCatalogue = catalogue.filter((item) => {
      const matchesCat = catCategory === 'All' || item.category === catCategory
      const q = catQuery.trim().toLowerCase()
      const matchesQ = !q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q) || item.material.toLowerCase().includes(q)
      return matchesCat && matchesQ
    })

    const addCatalogueItem = (e) => {
      e.preventDefault()
      if (!catForm.name.trim() || !Number(catForm.rate)) {
        toast('Enter product name and rate', 'error')
        return
      }
      setCatalogue((prev) => [{
        id: `CAT-${String(Date.now()).slice(-3)}`,
        sku: catForm.sku.trim() || `WM-${String(Date.now()).slice(-4)}`,
        name: catForm.name.trim(),
        category: catForm.category,
        image: catForm.image || oakDoorImage,
        rate: Number(catForm.rate),
        unit: catForm.unit,
        moq: catForm.moq || '10 units',
        leadTime: catForm.leadTime || '7–10 days',
        material: catForm.material.trim() || 'BWR 710 Marine Plywood',
        finish: catForm.finish.trim() || 'Custom sizes available',
        active: true,
        sampleReady: true,
      }, ...prev])
      setShowAddCat(false)
      setCatForm({ name: '', sku: '', category: 'Doors & Frames', image: '', rate: '', unit: 'per unit', moq: '20 units', leadTime: '7–10 days', material: '', finish: '' })
      toast('Catalogue item added')
    }

    return (
      <div className="phone-page logistics-page">
        <Header title="Workshop Catalogue" subtitle="B2B product specs, MOQ & lead times" back />
        <main className="page-content">
          <div className="fk-order-search">
            <Search size={16} />
            <input value={catQuery} onChange={(e) => setCatQuery(e.target.value)} placeholder="Search by product, SKU or material..." aria-label="Search catalogue" />
          </div>

          <div className="filter-chips">
            {CATALOGUE_CATEGORIES.map((cat) => (
              <button key={cat} type="button" className={catCategory === cat ? 'active' : ''} onClick={() => setCatCategory(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <button type="button" className="add-product" style={{ marginBottom: 12 }} onClick={() => setShowAddCat((v) => !v)}>
            <Plus size={16} /> {showAddCat ? 'Close Form' : 'Add Catalogue Product'}
          </button>

          {showAddCat && (
            <form className="quotation-form" style={{ marginBottom: 14 }} onSubmit={addCatalogueItem}>
              <div className="quotation-form-heading"><h2>New catalogue product</h2><span>B2B Spec</span></div>
              <label className="quotation-full-field">
                <span>Product photo</span>
                <input type="file" accept="image/*" style={{ paddingTop: 9 }} onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) setCatForm((prev) => ({ ...prev, image: URL.createObjectURL(file) }))
                }} />
              </label>
              <label className="quotation-full-field">
                <span>Product name *</span>
                <input required placeholder="e.g. Teak Veneer Flush Door" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} />
              </label>
              <div className="quotation-fields">
                <label>
                  <span>Category</span>
                  <Select value={catForm.category} onChange={(e) => setCatForm({ ...catForm, category: e.target.value })}>
                    {CATALOGUE_CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
                  </Select>
                </label>
                <label>
                  <span>SKU Code</span>
                  <input placeholder="WM-FD-105" value={catForm.sku} onChange={(e) => setCatForm({ ...catForm, sku: e.target.value })} />
                </label>
              </div>
              <div className="quotation-fields">
                <label>
                  <span>Rate (₹) *</span>
                  <input required type="number" min="0" placeholder="3200" value={catForm.rate} onChange={(e) => setCatForm({ ...catForm, rate: e.target.value })} />
                </label>
                <label>
                  <span>Unit</span>
                  <Select value={catForm.unit} onChange={(e) => setCatForm({ ...catForm, unit: e.target.value })}>
                    <option>per unit</option><option>per sq ft</option><option>per seat</option><option>per set</option>
                  </Select>
                </label>
              </div>
              <div className="quotation-fields">
                <label>
                  <span>MOQ</span>
                  <input placeholder="20 units" value={catForm.moq} onChange={(e) => setCatForm({ ...catForm, moq: e.target.value })} />
                </label>
                <label>
                  <span>Lead time</span>
                  <input placeholder="7–10 days" value={catForm.leadTime} onChange={(e) => setCatForm({ ...catForm, leadTime: e.target.value })} />
                </label>
              </div>
              <label className="quotation-full-field">
                <span>Core material & thickness</span>
                <input placeholder="e.g. 18mm BWR 710 Marine Ply · Teak Veneer" value={catForm.material} onChange={(e) => setCatForm({ ...catForm, material: e.target.value })} />
              </label>
              <label className="quotation-full-field">
                <span>Finish & customization</span>
                <input placeholder="e.g. Matte PU Polish · Custom sizes" value={catForm.finish} onChange={(e) => setCatForm({ ...catForm, finish: e.target.value })} />
              </label>
              <button type="submit" className="quotation-submit"><Plus size={16} /> Save to Catalogue</button>
            </form>
          )}

          {filteredCatalogue.length ? filteredCatalogue.map((item) => (
            <section className="logistics-list-card tender-card" key={item.id}>
              <div style={{ display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr)', gap: 12, alignItems: 'center' }}>
                <div className="fk-order-thumb" style={{ width: 72, height: 72 }}>
                  <img src={item.image} alt={item.name} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="tender-card-head">
                    <div style={{ minWidth: 0 }}>
                      <span className="tender-id">{item.sku} · {item.category}</span>
                      <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</strong>
                    </div>
                    <span className={`quote-status-badge ${item.active ? 'status-accepted' : 'status-expired'}`}>
                      {item.active ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <div style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: 'var(--wood-maroon)' }}>
                    ₹{Number(item.rate).toLocaleString('en-IN')} <small style={{ color: '#858078', fontWeight: 600 }}>{item.unit}</small>
                  </div>
                </div>
              </div>

              <div className="tender-meta-grid">
                <div><Package size={13} /><span>MOQ: {item.moq}</span></div>
                <div><Clock size={13} /><span>Lead: {item.leadTime}</span></div>
                <div><Layers3 size={13} /><span>{item.material}</span></div>
                <div><CheckCircle2 size={13} /><span>{item.finish}</span></div>
              </div>

              <div className="logistics-actions">
                <button
                  type="button"
                  onClick={() => setCatalogue((prev) => prev.map((c) => c.id === item.id ? { ...c, active: !c.active } : c))}
                >
                  {item.active ? 'Pause Item' : 'Activate'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigate('/manufacturer/quotations', {
                    state: {
                      tender: {
                        title: item.name,
                        client: '',
                        location: 'Bengaluru',
                        spec: `${item.material} · MOQ ${item.moq}`,
                        suggestedAmount: Number(item.rate) * 20,
                      },
                    },
                  })}
                >
                  <Send size={14} /> Send Quote
                </button>
              </div>
            </section>
          )) : (
            <div className="empty-state">
              <Package size={30} />
              <h3>No catalogue items found</h3>
              <p>Try a different search or add a new workshop product.</p>
            </div>
          )}
        </main>
      </div>
    )
  }

  const dashboard = isManufacturer
    ? [
        { title:'Bulk order requests', copy:'6 new requests', icon:ClipboardList, to:`/${segment}/orders` },
        { title:'Production capacity', copy:'240 units / month', icon:Store },
        { title:'Sample approvals', copy:'3 awaiting approval', icon:Package },
      ]
    : [
        { title:'Hiring requests', copy:'4 active requests', icon:BriefcaseBusiness, to:`/${segment}/requests` },
        { title:'Team availability', copy:'12 members available', icon:UserRound, to:`/${segment}/team` },
        { title:'Project progress', copy:'3 projects in progress', icon:CalendarCheck },
      ]

  const routeView = view === segment ? 'Dashboard' : `${view.charAt(0).toUpperCase()}${view.slice(1)}`

  return (
    <div className="phone-page logistics-page">
      <Header title={routeView === 'Dashboard' ? roleName : routeView} back={routeView !== 'Dashboard'} />
      <main className="page-content">
        {view === segment && <>
          <section className="logistics-summary-grid">
            <article className="logistics-summary-card"><i><ClipboardList size={17} /></i><span>{isManufacturer ? 'Orders' : 'Requests'}</span><strong>6</strong><small>Active</small></article>
            <article className="logistics-summary-card"><i><Package size={17} /></i><span>Capacity</span><strong>{isManufacturer ? '240' : '18'}</strong><small>{isManufacturer ? 'units/mo' : 'members'}</small></article>
            <article className="logistics-summary-card"><i><BarChart3 size={17} /></i><span>Earnings</span><strong>₹92K</strong><small>This week</small></article>
          </section>
          <section className="logistics-chart-card"><div className="section-heading"><div><span>EARNINGS</span><h2>Weekly</h2></div></div><ResponsiveContainer width="100%" height={180}><LineChart data={earnings}><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="value" stroke="#8C021C" strokeWidth={3} /></LineChart></ResponsiveContainer></section>
          {isManufacturer && (
            <section>
              <div className="section-heading"><div><span>TENDERS & QUOTES</span><h2>Quick access</h2></div></div>
              <div className="logistics-list-card">
                <button type="button" onClick={() => navigate('/manufacturer/tenders')}>
                  <i><Navigation size={17} /></i>
                  <span><strong>Nearby Tenders</strong><small>{MANUFACTURER_TENDERS.length} open bulk & workshop tenders near you</small></span>
                  <span className="logistics-status">Open</span>
                </button>
                <button type="button" onClick={() => navigate('/manufacturer/quotations')}>
                  <i><FileText size={17} /></i>
                  <span><strong>Quotations</strong><small>{manufacturerQuotations.length} quotations · Create & track status</small></span>
                  <span className="logistics-status">View</span>
                </button>
              </div>
            </section>
          )}
        </>}
        <section>
          <div className="section-heading"><div><span>{roleName.toUpperCase()}</span><h2>{routeView}</h2></div></div>
          <div className="logistics-list-card">
            {dashboard.map(({ title, copy, icon:Icon, to }) => (
              <button key={title} onClick={() => to ? navigate(to) : toast(`${title} opened`)}><i><Icon size={17} /></i><span><strong>{title}</strong><small>{copy}</small></span></button>
            ))}
          </div>
        </section>
        {isManufacturer && view === 'orders' && (
          <section><div className="section-heading"><div><span>PRODUCTION</span><h2>Order stages</h2></div></div><div className="logistics-list-card">{['Sample approval','Material procurement','Production','Quality check','Dispatch'].map((stage,index)=><button key={stage}><i>{index+1}</i><span><strong>{stage}</strong><small>{index < 2 ? 'Completed' : index === 2 ? 'In progress · 60%' : 'Pending'}</small></span></button>)}</div></section>
        )}
        {!isManufacturer && (view === 'team' || view === 'contacts') && (
          <>
            <section>
              <div className="section-heading"><div><span>GROUP COMMUNICATION</span><h2>Team chat & call</h2></div></div>
              <div className="logistics-actions" style={{ marginTop: 0 }}>
                <button type="button" onClick={() => setCommScreen('group-chat')}><MessageCircle size={15} /> Group Chat</button>
                <button type="button" className="btn btn-primary" onClick={() => setCommScreen('group-call')}><Phone size={15} /> Group Call</button>
              </div>
            </section>
            <section>
              <div className="section-heading"><div><span>TEAM</span><h2>Members</h2></div></div>
              <div className="logistics-list-card">
                {TEAM_MEMBERS.map((member) => (
                  <article className="driver-row" key={member.id}>
                    <button type="button" className="driver-main" onClick={() => navigate(`/chat?name=${encodeURIComponent(member.name)}&phone=${encodeURIComponent(member.phone)}`)}>
                      <div className="driver-avatar">{member.photo}</div>
                      <span><strong>{member.name}</strong><small>{member.rate}</small></span>
                      <b className="available">Active</b>
                    </button>
                    <div className="contact-actions">
                      <a href={`tel:${member.phone}`}><Phone size={15} /> Call</a>
                      <button type="button" onClick={() => navigate(`/chat?name=${encodeURIComponent(member.name)}&phone=${encodeURIComponent(member.phone)}`)}>Chat</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
