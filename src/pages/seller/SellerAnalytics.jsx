import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

const PIE_COLORS = ['#8C021C', '#2E6F40', '#C87A2B', '#4A6FA5']

export default function SellerAnalytics() {
  const { quotations, orders } = useStore()
  const bars = [58, 72, 46, 86, 64, 92, 78]
  const mostPurchased = [
    { name: 'Teak Wood Planks', value: 185 + orders.filter((o) => o.product?.includes('Teak')).length * 15 },
    { name: 'Marine Plywood 710', value: 120 + orders.filter((o) => o.product?.includes('Plywood')).length * 15 },
    { name: 'Solid Oak Doors', value: 78 + orders.filter((o) => o.product?.includes('Oak')).length * 10 },
    { name: 'Pinewood Crates', value: 52 },
  ]
  const totalPurchased = mostPurchased.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="phone-page">
      <Header title="Analytics" back />
      <div className="page-content">
        <div className="analytics-summary"><span>THIS MONTH</span><h1>2,84,500</h1><p>18.4% from last month</p></div>
        <div className="chart-card"><div className="chart-title"><strong>Weekly leads</strong><span>Last 7 days</span></div><div className="bar-chart">{bars.map((height, i) => <div key={i}><i style={{ height: `${height}%` }} /><span>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span></div>)}</div></div>
        <div className="chart-card">
          <div className="chart-title"><strong>Most purchased products</strong><span>By units sold</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: '140px minmax(0, 1fr)', alignItems: 'center', gap: 10 }}>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={mostPurchased} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={32} outerRadius={58} paddingAngle={2}>
                  {mostPurchased.map((entry, idx) => <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {mostPurchased.map((item, idx) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, fontSize: 10 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#27231f', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <i style={{ width: 8, height: 8, borderRadius: '50%', background: PIE_COLORS[idx % PIE_COLORS.length], flexShrink: 0 }} />
                    {item.name}
                  </span>
                  <strong style={{ color: '#8C021C', flexShrink: 0 }}>{item.value} ({Math.round((item.value / totalPurchased) * 100)}%)</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="analytics-grid"><article><span>Views</span><strong>12.8K</strong><p>+8.2%</p></article><article><span>Leads</span><strong>{quotations.length + 48}</strong><p>+12.1%</p></article><article><span>Conversion</span><strong>26%</strong><p>+3.4%</p></article><article><span>Avg. quote</span><strong>₹18.2K</strong><p>-1.2%</p></article></div>
      </div>
    </div>
  )
}
