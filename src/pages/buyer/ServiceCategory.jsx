import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, Search, SlidersHorizontal, Star } from 'lucide-react'
import Header from '../../components/layout/Header'
import Select from '../../components/ui/Select'
import { serviceCategories, serviceProviders } from '../../data/serviceData'

export default function ServiceCategory() {
  const navigate = useNavigate()
  const { categoryId } = useParams()
  const category = serviceCategories.find((item) => item.id === categoryId) || serviceCategories[0]
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('All')
  const [minRating, setMinRating] = useState('0')
  const [verified, setVerified] = useState(false)
  const [available, setAvailable] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const providers = useMemo(() => serviceProviders.filter((provider) => (
    provider.categoryId === category.id
    && provider.verified === true
    && (!query || `${provider.name} ${provider.location}`.toLowerCase().includes(query.toLowerCase()))
    && (city === 'All' || provider.city === city)
    && provider.rating >= Number(minRating)
    && (!verified || provider.verified)
    && (!available || provider.available)
  )), [category.id, query, city, minRating, verified, available])

  const cities = ['All', ...new Set(serviceProviders.map((provider) => provider.city))]

  return (
    <div className="phone-page service-category-page">
      <Header title={category.name} subtitle="Find verified service providers" back />
      <main className="page-content service-category-content">
        <div className="service-search-row">
          <label>
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search provider or location" />
          </label>
          <button type="button" aria-label="Open service filters" onClick={() => setFiltersOpen((open) => !open)}>
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {filtersOpen && (
          <div className="service-filter-panel">
            <label><span>City</span><Select value={city} onChange={(event) => setCity(event.target.value)}>{cities.map((item) => <option key={item}>{item}</option>)}</Select></label>
            <label><span>Minimum rating</span><Select value={minRating} onChange={(event) => setMinRating(event.target.value)}><option value="0">All ratings</option><option value="4.5">4.5 and above</option><option value="4.7">4.7 and above</option></Select></label>
            <label className="service-check"><input type="checkbox" checked={verified} onChange={(event) => setVerified(event.target.checked)} /><span>Verified only</span></label>
            <label className="service-check"><input type="checkbox" checked={available} onChange={(event) => setAvailable(event.target.checked)} /><span>Available now</span></label>
          </div>
        )}

        <div className="service-provider-count"><strong>{providers.length}</strong> providers found</div>
        <div className="service-provider-list">
          {providers.map((provider) => (
            <article className="service-provider-card" key={provider.id} onClick={() => navigate(`/buyer/services/provider/${provider.id}`)}>
              <div className="service-provider-image" style={{ backgroundImage: `linear-gradient(135deg, rgba(39,35,31,.08), rgba(39,35,31,.42)), url("${provider.images[0]}")` }}>
                {provider.verified && <span><CheckCircle2 size={13} /> Verified</span>}
              </div>
              <div className="service-provider-body">
                <div className="service-provider-title">
                  <div><h3>{provider.name}</h3><p>{provider.location}</p></div>
                  <span className={provider.available ? 'available' : 'busy'}>{provider.available ? 'Available' : 'Busy'}</span>
                </div>
                <div className="service-provider-meta">
                  <b><Star size={13} fill="currentColor" /> {provider.rating} <small>({provider.reviews})</small></b>
                  <strong>₹{provider.rate.toLocaleString('en-IN')} <small>{provider.rateUnit}</small></strong>
                </div>
              </div>
            </article>
          ))}
          {!providers.length && (
            <div className="empty-state"><h3>No providers found</h3><p>Try another city or remove a filter.</p></div>
          )}
        </div>
      </main>
    </div>
  )
}
