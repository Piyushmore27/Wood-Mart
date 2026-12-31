import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, BarChart3, BriefcaseBusiness, CalendarCheck, CalendarDays, ClipboardList, FileText, IndianRupee, MapPin, MessageCircle, Mic, MicOff, Navigation, Package, Paperclip, Phone, PhoneOff, Send, ShoppingCart, Store, UserRound, Users } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'
import LanguageSelector from '../../components/shared/LanguageSelector'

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

const QUOTATION_STATUSES = ['All', 'Sent', 'Viewed', 'Accepted', 'Rejected', 'Expired']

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

  const [mfgQuoteTab, setMfgQuoteTab] = useState(location.state?.tender ? 'create' : 'list')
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
          <section className="role-profile-card logistics-company-card"><div className="role-profile-avatar"><span>{isManufacturer ? 'MW' : 'CT'}</span></div><strong>{isManufacturer ? 'Shree Modular Works' : 'Kumar Build Team'}</strong><small>{roleName}</small></section>
          <section className="logistics-settings-card">
            {isManufacturer ? <>
              <button type="button"><i><Store size={17} /></i><span><strong>Workshop</strong><small>Bhiwandi, Maharashtra</small></span></button>
              <button type="button"><i><Package size={17} /></i><span><strong>Capacity</strong><small>240 units per month</small></span></button>
              <button type="button"><i><ClipboardList size={17} /></i><span><strong>Documents</strong><small>GST and workshop licence verified</small></span></button>
            </> : <>
              <button type="button"><i><Users size={17} /></i><span><strong>Team size</strong><small>18 skilled members</small></span></button>
              <button type="button"><i><Store size={17} /></i><span><strong>Service area</strong><small>Mumbai and Pune</small></span></button>
              <button type="button"><i><BriefcaseBusiness size={17} /></i><span><strong>Daily capacity</strong><small>3 active projects</small></span></button>
            </>}
            <button type="button" onClick={() => navigate('/cart')}><i><ShoppingCart size={17} /></i><span><strong>My Cart ({cart.length})</strong><small>View saved products & checkout</small></span></button>
            <LanguageSelector variant="logistics" />
          </section>
          <div className="profile-action-row"><button onClick={() => toast('Demo profile edit opened')}>Edit profile</button><button onClick={() => toast('Documents opened')}>Documents</button></div>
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
