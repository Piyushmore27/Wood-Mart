import { useLocation, useNavigate } from 'react-router-dom'
import { BarChart3, BriefcaseBusiness, CalendarCheck, ClipboardList, MessageCircle, Package, Phone, Store, UserRound } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function RoleWorkspace() {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, toast } = useStore()
  const segment = location.pathname.split('/')[1]
  const view = location.pathname.split('/').pop()
  const isManufacturer = segment === 'manufacturer'
  const roleName = isManufacturer ? 'Manufacturer / Workshop' : 'Contractor / Team'

  const earnings = [
    { name:'Mon', value:18 }, { name:'Tue', value:24 }, { name:'Wed', value:21 },
    { name:'Thu', value:32 }, { name:'Fri', value:38 },
  ]

  if (view === 'profile') {
    return (
      <div className="phone-page logistics-page">
        <Header title={`${roleName} Profile`} back />
        <main className="page-content">
          <section className="role-profile-card logistics-company-card"><div className="role-profile-avatar"><span>{isManufacturer ? 'MW' : 'CT'}</span></div><strong>{isManufacturer ? 'Shree Modular Works' : 'Kumar Build Team'}</strong><small>{roleName}</small></section>
          <section className="logistics-settings-card">
            {isManufacturer ? <>
              <button><span><strong>Workshop</strong><small>Bhiwandi, Maharashtra</small></span></button>
              <button><span><strong>Capacity</strong><small>240 units per month</small></span></button>
              <button><span><strong>Documents</strong><small>GST and workshop licence verified</small></span></button>
            </> : <>
              <button><span><strong>Team size</strong><small>18 skilled members</small></span></button>
              <button><span><strong>Service area</strong><small>Mumbai and Pune</small></span></button>
              <button><span><strong>Daily capacity</strong><small>3 active projects</small></span></button>
            </>}
          </section>
          <div className="profile-action-row"><button onClick={() => toast('Demo profile edit opened')}>Edit profile</button><button onClick={() => toast('Documents opened')}>Documents</button></div>
          <button className="buyer-profile-logout" onClick={() => { logout(); navigate('/', { replace: true }) }}>Logout</button>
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
        {!isManufacturer && view === 'team' && (
          <section><div className="section-heading"><div><span>TEAM</span><h2>Members</h2></div></div><div className="logistics-list-card">{['Raju Carpenter','Vikram Painter','Sunil Polisher','Mahesh Helper'].map((name,index)=><button key={name}><i><UserRound size={17} /></i><span><strong>{name}</strong><small>{['₹800/day','₹700/day','₹750/day','₹600/day'][index]} · Available</small></span></button>)}</div></section>
        )}
      </main>
    </div>
  )
}
