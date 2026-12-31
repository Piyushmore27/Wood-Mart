import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Heart, Plus, Search, SlidersHorizontal, X } from 'lucide-react'
import gsap from 'gsap'
import ProductCarousel from '../../components/shared/ProductCarousel'
import { categories, products } from '../../data/mockData'
import { serviceCategories } from '../../data/serviceData'
import { useStore } from '../../store/useStore'
import Select from '../../components/ui/Select'

export default function SearchPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [marketplaceTab, setMarketplaceTab] = useState(searchParams.get('tab') === 'Services' ? 'Services' : 'Products')
  const [loading, setLoading] = useState(true)
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const [recentSearches, setRecentSearches] = useState(['Teak wood', 'Marine plywood', 'Oak door'])
  const [bannerIndex, setBannerIndex] = useState(0)
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [draftVerifiedOnly, setDraftVerifiedOnly] = useState(false)
  const [species, setSpecies] = useState('All')
  const [grade, setGrade] = useState('All')
  const [locationFilter, setLocationFilter] = useState('All')
  const [draftSpecies, setDraftSpecies] = useState('All')
  const [draftGrade, setDraftGrade] = useState('All')
  const [draftLocation, setDraftLocation] = useState('All')
  const [sheet, setSheet] = useState(false)
  const [sort, setSort] = useState('Popular')
  const [category, setCategory] = useState('All')
  const [draftSort, setDraftSort] = useState('Popular')
  const [draftCategory, setDraftCategory] = useState('All')
  const [draftMinPrice, setDraftMinPrice] = useState('')
  const [draftMaxPrice, setDraftMaxPrice] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const sheetRef = useRef(null)
  const backdropRef = useRef(null)
  const closingRef = useRef(false)
  const { wishlist, toggleWishlist, toast, user } = useStore()
  const results = useMemo(() => {
    const list = products.filter((p) => (
      `${p.name} ${p.category} ${p.location} ${p.species} ${p.grade}`.toLowerCase().includes(query.toLowerCase())
      && (category === 'All' || p.category === category)
      && (species === 'All' || p.species === species)
      && (grade === 'All' || p.grade === grade)
      && (locationFilter === 'All' || p.location === locationFilter)
      && (!minPrice || p.price >= Number(minPrice))
      && (!maxPrice || p.price <= Number(maxPrice))
      && (!verifiedOnly || p.supplier)
    ))
    if (sort === 'Low price') return [...list].sort((a,b) => a.price-b.price)
    if (sort === 'Top rated') return [...list].sort((a,b) => b.rating-a.rating)
    return list
  }, [query, sort, category, minPrice, maxPrice, species, grade, locationFilter, verifiedOnly])

  useEffect(() => {
    setLoading(true)
    const timeout = window.setTimeout(() => setLoading(false), 380)
    return () => window.clearTimeout(timeout)
  }, [query, category, sort, minPrice, maxPrice, species, grade, locationFilter, verifiedOnly, marketplaceTab])

  useEffect(() => {
    if (marketplaceTab !== 'Products') return
    const interval = window.setInterval(() => setBannerIndex((index) => (index + 1) % 3), 4200)
    return () => window.clearInterval(interval)
  }, [marketplaceTab])

  useEffect(() => {
    if (!sheet) return

    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    const previousBodyPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    closingRef.current = false

    const handleEscape = (event) => {
      if (event.key === 'Escape') closeFilters()
    }
    document.addEventListener('keydown', handleEscape)

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.killTweensOf([backdropRef.current, sheetRef.current])
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: 'power1.out' })
      gsap.set(sheetRef.current, { x: 0, y: 32, opacity: 0.98 })
      gsap.to(sheetRef.current, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out',
        onComplete: () => gsap.set(sheetRef.current, { clearProps: 'transform' }),
      })
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
      document.body.style.paddingRight = previousBodyPaddingRight
      document.removeEventListener('keydown', handleEscape)
    }
  }, [sheet])

  const openFilters = () => {
    setDraftSort(sort)
    setDraftCategory(category)
    setDraftMinPrice(minPrice)
    setDraftMaxPrice(maxPrice)
    setDraftSpecies(species)
    setDraftGrade(grade)
    setDraftLocation(locationFilter)
    setDraftVerifiedOnly(verifiedOnly)
    setSheet(true)
  }

  const closeFilters = () => {
    if (closingRef.current) return
    if (!sheetRef.current || !backdropRef.current) {
      setSheet(false)
      return
    }
    closingRef.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSheet(false)
      return
    }
    gsap.killTweensOf([sheetRef.current, backdropRef.current])
    gsap.to(sheetRef.current, {
      x: 0,
      y: 32,
      opacity: 0,
      duration: 0.18,
      ease: 'power1.in',
    })
    gsap.to(backdropRef.current, { opacity: 0, duration: 0.18, onComplete: () => setSheet(false) })
  }

  const applyFilters = () => {
    if (draftMinPrice && draftMaxPrice && Number(draftMinPrice) > Number(draftMaxPrice)) {
      toast('Minimum price cannot be higher than maximum price', 'error')
      return
    }
    setSort(draftSort)
    setCategory(draftCategory)
    setMinPrice(draftMinPrice)
    setMaxPrice(draftMaxPrice)
    setSpecies(draftSpecies)
    setGrade(draftGrade)
    setLocationFilter(draftLocation)
    setVerifiedOnly(draftVerifiedOnly)
    closeFilters()
  }

  const resetFilters = () => {
    setDraftSort('Popular')
    setDraftCategory('All')
    setDraftMinPrice('')
    setDraftMaxPrice('')
    setDraftSpecies('All')
    setDraftGrade('All')
    setDraftLocation('All')
    setDraftVerifiedOnly(false)
  }

  const saveProduct = (event, product) => {
    event.stopPropagation()
    if (!user) {
      useStore.getState().setPendingAction({ path: '/buyer/wishlist' })
      navigate('/auth')
      return
    }
    toggleWishlist(product.id)
    toast(wishlist.includes(product.id) ? 'Removed from saved items' : 'Saved to wishlist')
  }

  const openProduct = (productId) => {
    navigate(`/buyer/product/${productId}`)
  }

  return (
    <div className="phone-page search-page">
      <header className="search-header">
        <div className="search-greeting">
          <div>
            <span>{user ? 'Welcome back,' : 'Explore our'}</span>
            <strong>{user?.name?.split(' ')[0] || 'Marketplace'}</strong>
          </div>
          <button aria-label="Open filters" onClick={openFilters}><SlidersHorizontal size={19} /></button>
        </div>
        <div className="search-toolbar">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSuggestionsOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && query.trim()) {
                setRecentSearches((current) => [query.trim(), ...current.filter((item) => item !== query.trim())].slice(0, 5))
                setSuggestionsOpen(false)
              }
            }}
            placeholder={marketplaceTab === 'Products' ? 'Search timber, plywood...' : 'Search a wood service...'}
          />
          {query && <button className="clear-search" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
        </div>
        {suggestionsOpen && (
          <div className="search-suggestions">
            <strong>{query ? 'Suggestions' : 'Recent searches'}</strong>
            {(query
              ? [...new Set(products.map((item) => item.name).filter((name) => name.toLowerCase().includes(query.toLowerCase())))].slice(0, 5)
              : recentSearches
            ).map((item) => (
              <button type="button" key={item} onClick={() => { setQuery(item); setSuggestionsOpen(false); setRecentSearches((current) => [item, ...current.filter((entry) => entry !== item)].slice(0, 5)) }}>
                <Search size={14} /><span>{item}</span>
              </button>
            ))}
            {!query && <button type="button" className="clear-recent" onClick={() => setRecentSearches([])}>Clear recent searches</button>}
          </div>
        )}
        <div className="marketplace-toggle" role="tablist" aria-label="Marketplace type">
          {['Products', 'Services'].map((item) => (
            <button
              type="button"
              role="tab"
              aria-selected={marketplaceTab === item}
              key={item}
              className={marketplaceTab === item ? 'active' : ''}
              onClick={() => {
                setMarketplaceTab(item)
                setCategory('All')
                setQuery('')
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <main className="search-content">
        {!query && category === 'All' && (
          marketplaceTab === 'Products' ? (
            <section className="search-banner" aria-label="Featured offers">
              {[
                { eyebrow: 'PROJECT SPECIAL', title: 'Build with better timber', copy: 'Verified materials for every scale of work.', category: 'Timber', image: 'https://images.unsplash.com/photo-1531914149726-4c0ca0e1a8b9?auto=format&fit=crop&w=900&q=82' },
                { eyebrow: 'PREMIUM PANELS', title: 'Upgrade every interior', copy: 'Quality panels and veneers from verified suppliers.', category: 'Panels', image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=82' },
                { eyebrow: 'FURNITURE RANGE', title: 'Ready solutions, fast delivery', copy: 'Explore finished furniture and hardware.', category: 'Furniture', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=82' },
              ].map((banner, index) => (
                <button
                  type="button"
                  key={banner.title}
                  className={bannerIndex === index ? 'active' : ''}
                  style={{ backgroundImage: `linear-gradient(90deg,rgba(246,241,232,.98) 0%,rgba(246,241,232,.82) 52%,rgba(246,241,232,.12) 100%),url("${banner.image}")` }}
                  onClick={() => setCategory(banner.category)}
                >
                  <span>{banner.eyebrow}</span>
                  <strong>{banner.title}</strong>
                  <small>{banner.copy}</small>
                </button>
              ))}
              <div className="search-banner-dots">
                {[0, 1, 2].map((dot) => <button type="button" key={dot} aria-label={`Show banner ${dot + 1}`} className={bannerIndex === dot ? 'active' : ''} onClick={() => setBannerIndex(dot)} />)}
              </div>
            </section>
          ) : null
        )}

        <section className="search-section">
          <div className="search-section-heading">
            <h2>All Categories <span>{marketplaceTab === 'Products' ? categories.length : serviceCategories.length}</span></h2>
            <button onClick={() => setCategory('All')}>See all</button>
          </div>
          {marketplaceTab === 'Products' && (
            <div className="search-category-row">
              <button type="button" className={category === 'All' ? 'active' : ''} onClick={() => setCategory('All')}>All</button>
              {categories.map((item) => (
                <button type="button" key={item.id} className={category === item.name ? 'active' : ''} onClick={() => setCategory(item.name)}>{item.name}</button>
              ))}
            </div>
          )}
        </section>

        {marketplaceTab === 'Products' && !query && (
          <section className="trending-products-section">
            <div className="search-section-heading"><h2>Trending products</h2><button onClick={() => setCategory('All')}>See all</button></div>
            <div className="trending-products-row">
              {products.filter((item) => item.trending).map((item) => (
                <button type="button" key={item.id}                 onClick={() => openProduct(item.id)}>
                  <img src={item.image} alt={item.name} />
                  <strong>{item.name}</strong>
                  <span>₹{item.price.toLocaleString('en-IN')} / {item.unit}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="search-section search-arrivals">
          <div className="search-section-heading">
            <h2>{marketplaceTab === 'Services' ? 'Available providers' : (query ? 'Search results' : 'New arrivals')}</h2>
            {marketplaceTab === 'Products' && (
              <div className="search-results-tools">
                <span>{results.length} results</span>
                <button onClick={openFilters}>{sort}</button>
              </div>
            )}
          </div>
          {loading && marketplaceTab === 'Products' ? (
            <div className="search-skeleton-grid">
              {[1,2,3,4].map((item) => <div key={item}><span /><div><i /><i /></div></div>)}
            </div>
          ) : marketplaceTab === 'Services' ? (
            <div className="service-preview-list">
              {serviceCategories.filter((item) => !query || item.name.toLowerCase().includes(query.toLowerCase())).slice(0, 4).map((item) => (
                <button type="button" key={item.id} onClick={() => navigate(`/buyer/services/${item.id}`)}>
                  <span style={{ backgroundImage: `linear-gradient(135deg, rgba(39,35,31,.10), rgba(39,35,31,.42)), url("${item.image}")` }}>{item.icon}</span>
                  <div><strong>{item.name}</strong><small>{item.description}</small></div>
                  <b>View</b>
                </button>
              ))}
            </div>
          ) : results.length ? (
            <div className="arrival-grid">
              {results.map((product) => (
                <article
                  className="arrival-card"
                  key={product.id}
                  role="link"
                  tabIndex={0}
                  onClick={() => openProduct(product.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') openProduct(product.id)
                  }}
                >
                  <div className="arrival-image" onClick={() => openProduct(product.id)}>
                    <ProductCarousel images={product.images || [product.image]} alt={product.name} />
                    {product.featured && <em>Featured</em>}
                    <button
                      className={wishlist.includes(product.id) ? 'arrival-save active' : 'arrival-save'}
                      aria-label="Save product"
                      onClick={(event) => saveProduct(event, product)}
                    >
                      <Heart size={16} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="arrival-info" onClick={() => openProduct(product.id)}>
                    <small>{product.category}</small>
                    <strong>{product.name}</strong>
                    <div>
                      <b>₹{product.price.toLocaleString('en-IN')} <span>/ {product.unit}</span></b>
                      <button aria-label={`View ${product.name}`} onClick={(event) => { event.stopPropagation(); openProduct(product.id) }}><Plus size={16} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state search-empty">
              <Search size={28} />
              <h3>No materials found</h3>
              <p>Try another name or category.</p>
            </div>
          )}
        </section>
      </main>

      {sheet && (
        <>
          <button ref={backdropRef} className="sheet-backdrop" aria-label="Close" onClick={closeFilters} />
          <aside
            ref={sheetRef}
            className="product-filter-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-filter-title"
          >
            <div className="sheet-grip" />
            <div className="sheet-heading"><h3 id="product-filter-title">Filter products</h3><button aria-label="Close filters" onClick={closeFilters}><X /></button></div>
            <div className="filter-scroll">
              <div className="filter-section-title">Category</div>
              <div className="filter-category-grid">
                {['All', ...categories.map((item) => item.name)].map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={draftCategory === item ? 'active' : ''}
                    onClick={() => setDraftCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="filter-section-title">Price range</div>
              <div className="filter-price-grid">
                <label><span>Minimum</span><div><b>₹</b><input type="number" min="0" placeholder="0" value={draftMinPrice} onChange={(e) => setDraftMinPrice(e.target.value)} /></div></label>
                <label><span>Maximum</span><div><b>₹</b><input type="number" min="0" placeholder="10000" value={draftMaxPrice} onChange={(e) => setDraftMaxPrice(e.target.value)} /></div></label>
              </div>
              <div className="filter-section-title">Species & grade</div>
              <div className="filter-detail-grid">
                <label><span>Species</span><Select value={draftSpecies} onChange={(event) => setDraftSpecies(event.target.value)}>
                  {['All', ...new Set(products.map((item) => item.species))].map((item) => <option key={item}>{item}</option>)}
                </Select></label>
                <label><span>Grade</span><Select value={draftGrade} onChange={(event) => setDraftGrade(event.target.value)}>
                  {['All', ...new Set(products.map((item) => item.grade))].map((item) => <option key={item}>{item}</option>)}
                </Select></label>
              </div>
              <div className="filter-detail-grid">
                <label><span>Location</span><Select value={draftLocation} onChange={(event) => setDraftLocation(event.target.value)}>
                  {['All', ...new Set(products.map((item) => item.location))].map((item) => <option key={item}>{item}</option>)}
                </Select></label>
                <label className="verified-filter"><input type="checkbox" checked={draftVerifiedOnly} onChange={(event) => setDraftVerifiedOnly(event.target.checked)} /><span>Verified suppliers</span></label>
              </div>
              <div className="filter-section-title">Sort by</div>
              {['Popular', 'Low price', 'Top rated'].map((option) => (
                <label className="radio-row" key={option}>
                  <span>{option}</span>
                  <input type="radio" checked={draftSort === option} onChange={() => setDraftSort(option)} />
                </label>
              ))}
            </div>
            <div className="filter-actions">
              <button type="button" className="btn filter-reset" onClick={resetFilters}>Reset</button>
              <button type="button" className="btn btn-primary filter-apply" onClick={applyFilters}>Apply filters</button>
            </div>
          </aside>
        </>
      )}
    </div>
  )
}
