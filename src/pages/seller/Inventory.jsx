import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { Boxes, Layers3, PackageCheck, Plus, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import { useStore } from '../../store/useStore'
import { products as catalogProducts } from '../../data/mockData'

export default function Inventory() {
  const {
    inventory, addInventory, updateInventory, removeInventory,
    serviceListings, addServiceListing, updateServiceListing, removeServiceListing, toast,
  } = useStore()
  const [sheet, setSheet] = useState(false)
  const [listingSheet, setListingSheet] = useState(false)
  const [listingMode, setListingMode] = useState('product')
  const [form, setForm] = useState({ name: '', stock: '', unit: 'cu ft', price: '' })
  const [listing, setListing] = useState({
    name: '', categoryId: 'logging-cutting', city: 'Mumbai', location: '',
    rate: '', rateUnit: 'per CFT', description: '', permit: '',
  })
  const chartRef = useRef(null)
  const productSummary = useMemo(() => ({
    total: inventory.reduce((sum, item) => sum + Number(item.stock || 0), 0),
    products: inventory.length,
    lowStock: inventory.filter((item) => item.status === 'Low stock').length,
  }), [inventory])
  const stockChartMax = useMemo(
    () => Math.max(...inventory.map((item) => Number(item.stock || 0)), 1),
    [inventory],
  )

  useEffect(() => {
    if (listingMode !== 'product' || !chartRef.current) return
    const context = gsap.context(() => {
      gsap.fromTo(
        '.inventory-chart-bar',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.65, stagger: 0.08, ease: 'power2.out' },
      )
    }, chartRef)
    return () => context.revert()
  }, [listingMode, inventory])

  const submit = (event) => {
    event.preventDefault()
    addInventory({ ...form, stock: Number(form.stock), price: Number(form.price) })
    setSheet(false)
    setForm({ name: '', stock: '', unit: 'cu ft', price: '' })
    toast('Product added to inventory')
  }

  const submitListing = (event) => {
    event.preventDefault()
    addServiceListing({ ...listing, rate: Number(listing.rate) || 0 })
    setListingSheet(false)
    setListing({ name: '', categoryId: 'logging-cutting', city: 'Mumbai', location: '', rate: '', rateUnit: 'per CFT', description: '', permit: '' })
    toast('Service listing added')
  }

  return (
    <div className="phone-page seller-inventory-page">
      <Header title="My inventory" subtitle="Products and service listings" back />
      <div className="page-content seller-listings-page">
        {listingMode === 'product' && (
          <section className="inventory-overview" aria-label="Inventory overview">
            <article>
              <i><Boxes size={16} /></i>
              <div><span>Total stock</span><strong>{productSummary.total.toLocaleString('en-IN')}</strong></div>
              <em><TrendingUp size={9} /> {productSummary.products} items</em>
            </article>
            <article>
              <i><PackageCheck size={16} /></i>
              <div><span>Products</span><strong>{productSummary.products}</strong></div>
              <em><TrendingUp size={9} /> Active listing</em>
            </article>
            <article>
              <i><Layers3 size={16} /></i>
              <div><span>Low stock</span><strong>{productSummary.lowStock}</strong></div>
              <em className={productSummary.lowStock ? 'warning' : ''}><TrendingDown size={9} /> {productSummary.lowStock ? 'Needs restock' : 'Healthy'}</em>
            </article>
          </section>
        )}
        {listingMode === 'product' && inventory.length > 0 && (
          <motion.section
            ref={chartRef}
            className="inventory-stock-chart"
            aria-label="Stock distribution"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="inventory-stock-chart-heading">
              <div><span>STOCK OVERVIEW</span><h2>Available units</h2></div>
              <strong>{productSummary.total.toLocaleString('en-IN')} units</strong>
            </div>
            <div className="inventory-chart-tabs" aria-label="Chart period">
              <button type="button">Today</button>
              <button type="button" className="active">Week</button>
              <button type="button">Month</button>
            </div>
            <div className="inventory-chart-bars">
              {inventory.map((item) => (
                <div className="inventory-chart-row" key={item.id}>
                  <div><span>{item.name}</span><strong>{item.stock} {item.unit}</strong></div>
                  <div className="inventory-chart-track">
                    <i
                      className={`inventory-chart-bar ${item.status === 'Low stock' ? 'low' : ''}`}
                      style={{ width: `${Math.max(6, (Number(item.stock || 0) / stockChartMax) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}
        <div className="seller-listing-toggle">
          <button type="button" className={listingMode === 'product' ? 'active' : ''} onClick={() => setListingMode('product')}>Products</button>
          <button type="button" className={listingMode === 'service' ? 'active' : ''} onClick={() => setListingMode('service')}>Services</button>
        </div>

        {listingMode === 'product' ? (
          <>
            <button className="add-product" onClick={() => setSheet(true)}><Plus /> Add product</button>
            {inventory.map((item) => (
              <article className="inventory-card" key={item.id}>
                {(() => {
                  const catalogItem = catalogProducts.find((product) => product.name === item.name)
                  return catalogItem ? <img className="inventory-product-image" src={catalogItem.image} alt={item.name} /> : <div className="inventory-product-image inventory-product-fallback"><Boxes size={22} /></div>
                })()}
                <div className="inventory-card-details">
                  <div className="inventory-card-title"><h3>{item.name}</h3><span className={item.status === 'Low stock' ? 'low' : ''}>{item.status}</span></div>
                  <p>₹{item.price.toLocaleString('en-IN')} / {item.unit}</p>
                  <div className="inventory-card-stock"><strong>{item.stock}</strong><span>{item.unit} in stock</span></div>
                  <button type="button" className="inventory-status-button" onClick={() => updateInventory(item.id, { status: item.status === 'In stock' ? 'Low stock' : 'In stock' })}>
                    Mark as {item.status === 'In stock' ? 'low stock' : 'in stock'}
                  </button>
                </div>
                <button className="inventory-delete" type="button" aria-label={`Delete ${item.name}`} onClick={() => { removeInventory(item.id); toast('Product deleted') }}><Trash2 size={14} /></button>
              </article>
            ))}
          </>
        ) : (
          <>
            <button className="add-product" onClick={() => setListingSheet(true)}><Plus /> Add service listing</button>
            {serviceListings.map((item) => (
              <article className="inventory-card seller-service-listing" key={item.id}>
                <div><h3>{item.name}</h3><p>{item.categoryId.replaceAll('-', ' ')}</p></div>
                <div><strong>₹{Number(item.rate || 0).toLocaleString('en-IN')}</strong><span>{item.rateUnit}</span></div>
                <button className={item.available ? 'low' : ''} onClick={() => updateServiceListing(item.id, { available: !item.available })}>{item.available ? 'Available' : 'Unavailable'}</button>
                <button className="inventory-delete" type="button" aria-label={`Delete ${item.name}`} onClick={() => { removeServiceListing(item.id); toast('Service listing deleted') }}><Trash2 size={14} /></button>
              </article>
            ))}
            {!serviceListings.length && <div className="empty-state"><h3>No service listings</h3><p>Add a service to receive provider enquiries.</p></div>}
          </>
        )}
      </div>

      {sheet && (
        <>
          <button className="sheet-backdrop" aria-label="Close" onClick={() => setSheet(false)} />
          <form className="bottom-sheet inventory-add-sheet" onSubmit={submit}>
            <div className="sheet-grip" />
            <div className="sheet-heading"><h3>Add inventory item</h3><button type="button" onClick={() => setSheet(false)}>×</button></div>
            <Field label="Product name"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Stock"><input required type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></Field>
            <Field label="Unit"><select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}><option>cu ft</option><option>sq ft</option><option>sheets</option><option>pieces</option></select></Field>
            <Field label="Price"><input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
            <Button type="submit" className="full">Add product</Button>
          </form>
        </>
      )}

      {listingSheet && (
        <>
          <button className="sheet-backdrop" aria-label="Close" onClick={() => setListingSheet(false)} />
          <form className="bottom-sheet provider-listing-sheet inventory-add-sheet" onSubmit={submitListing}>
            <div className="sheet-grip" />
            <div className="sheet-heading"><h3>Add service listing</h3><button type="button" onClick={() => setListingSheet(false)}>×</button></div>
            <Field label="Provider / service name"><input required value={listing.name} onChange={(e) => setListing({ ...listing, name: e.target.value })} /></Field>
            <Field label="Service category">
              <select value={listing.categoryId} onChange={(e) => setListing({ ...listing, categoryId: e.target.value })}>
                <option value="logging-cutting">Logging & Cutting</option>
                <option value="sawmill-processing">Sawmill & Processing</option>
                <option value="custom-manufacturing">Custom Manufacturing</option>
                <option value="interior-woodwork">Interior & Woodwork</option>
                <option value="transport-logistics">Transport & Logistics</option>
                <option value="wood-recycling">Wood Waste & Recycling</option>
              </select>
            </Field>
            <div className="listing-two-fields">
              <Field label="City"><input required value={listing.city} onChange={(e) => setListing({ ...listing, city: e.target.value })} /></Field>
              <Field label="Location"><input required value={listing.location} onChange={(e) => setListing({ ...listing, location: e.target.value })} /></Field>
            </div>
            <div className="listing-two-fields">
              <Field label="Rate"><input required type="number" min="0" value={listing.rate} onChange={(e) => setListing({ ...listing, rate: e.target.value })} /></Field>
              <Field label="Rate unit"><select value={listing.rateUnit} onChange={(e) => setListing({ ...listing, rateUnit: e.target.value })}><option>per CFT</option><option>per sq ft</option><option>per sq m</option><option>per trip</option><option>per day</option><option>per piece</option></select></Field>
            </div>
            <Field label="Description"><textarea value={listing.description} onChange={(e) => setListing({ ...listing, description: e.target.value })} /></Field>
            {(listing.categoryId === 'logging-cutting' || listing.categoryId === 'wood-recycling') && (
              <Field label="Permit / document upload"><input type="file" accept=".pdf,image/*" onChange={(e) => setListing({ ...listing, permit: e.target.files?.[0]?.name || '' })} /></Field>
            )}
            <Button type="submit" className="full">Add listing</Button>
          </form>
        </>
      )}
    </div>
  )
}
