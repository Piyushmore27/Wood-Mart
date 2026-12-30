import Header from '../../components/layout/Header'
import { useStore } from '../../store/useStore'

export default function SellerAnalytics() {
  const { quotations } = useStore()
  const bars=[58,72,46,86,64,92,78]
  return (
    <div className="phone-page"><Header title="Analytics" back /><div className="page-content"><div className="analytics-summary"><span>THIS MONTH</span><h1>Ã¢â€šÂ¹2,84,500</h1><p>Ã¢â€ â€˜ 18.4% from last month</p></div><div className="chart-card"><div className="chart-title"><strong>Weekly leads</strong><span>Last 7 days</span></div><div className="bar-chart">{bars.map((height,i)=><div key={i}><i style={{height:`${height}%`}}/><span>{['M','T','W','T','F','S','S'][i]}</span></div>)}</div></div><div className="analytics-grid"><article><span>Views</span><strong>12.8K</strong><p>+8.2%</p></article><article><span>Leads</span><strong>{quotations.length+48}</strong><p>+12.1%</p></article><article><span>Conversion</span><strong>26%</strong><p>+3.4%</p></article><article><span>Avg. quote</span><strong>Ã¢â€šÂ¹18.2K</strong><p>-1.2%</p></article></div></div></div>
  )
}
