import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { Boxes, Camera, Layers3, PackageCheck, Plus, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import Select from '../../components/ui/Select'
import { useStore } from '../../store/useStore'
import { categories, products as catalogProducts } from '../../data/mockData'

const INITIAL_PRODUCT_FORM = {
  name: '',
  category: 'Timber',
  image: '',
  stock: '',
  moq: '10',
  unit: 'cu ft',
  price: '',
  species: '',
  grade: 'A+',
  dimensions: '',
  moisture: '',
  finish: '',
  description: '',
}

export default function Inventory() {
  const {
    inventory, addInventory, updateInventory, removeInventory,
    serviceListings, addServiceListing, updateServiceListing, removeServiceListing, toast,
  } = useStore()
  const [sheet, setSheet] = useState(false)
  const [listingSheet, setListingSheet] = useState(false)
  const [listingMode, setListingMode] = useState('product')
  const [form, setForm] = useState(INITIAL_PRODUCT_FORM)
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
    addInventory({
      ...form,
      stock: Number(form.stock),
      moq: Number(form.moq) || 1,
      price: Number(form.price),
    })
    setSheet(false)
    setForm(INITIAL_PRODUCT_FORM)
    toast('Product added to inventory')
  }

  const onProductPhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setForm((prev) => ({ ...prev, image: URL.createObjectURL(file) }))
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
                  if (item.image) return <img className="inventory-product-image" src={item.image} alt={item.name} />
                  const catalogItem = catalogProducts.find((product) => product.name === item.name)
                  return catalogItem ? <img className="inventory-product-image" src={catalogItem.image} alt={item.name} /> : <div className="inventory-product-image inventory-product-fallback"><Boxes size={22} /></div>
                })()}
                <div className="inventory-card-details">
                  <div className="inventory-card-title"><h3>{item.name}</h3><span className={item.status === 'Low stock' ? 'low' : ''}>{item.status}</span></div>
                  <p>₹{item.price.toLocaleString('en-IN')} / {item.unit}{item.category ? ` · ${item.category}` : ''}</p>
                  <div className="inventory-card-stock"><strong>{item.stock}</strong><span>{item.unit} in stock{item.grade ? ` · Grade ${item.grade}` : ''}</span></div>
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
          <form className="bottom-sheet provider-listing-sheet inventory-add-sheet" onSubmit={submit}>
            <div className="sheet-grip" />
            <div className="sheet-heading"><h3>Add product</h3><button type="button" onClick={() => setSheet(false)}>×</button></div>

            <Field label="Product photo">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {form.image ? (
                  <img src={form.image} alt="Preview" style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', border: '1px solid #e7e1d7' }} />
                ) : (
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: '#f4f1ec', display: 'grid', placeItems: 'center', color: '#858078' }}><Camera size={18} /></div>
                )}
                <input type="file" accept="image/*" onChange={onProductPhoto} />
              </div>
            </Field>

            <Field label="Product name *"><input required placeholder="e.g. Burmese Teak Planks" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>

            <div className="listing-two-fields">
              <Field label="Category *">
                <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {categories.map((cat) => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                </Select>
              </Field>
              <Field label="Grade">
                <Select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                  <option value="A+">A+ Premium</option>
                  <option value="A">A Grade</option>
                  <option value="BWR 710">BWR 710</option>
                  <option value="Commercial">Commercial</option>
                </Select>
              </Field>
            </div>

            <div className="listing-two-fields">
              <Field label="Price (₹) *"><input required type="number" min="0" placeholder="1850" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
              <Field label="Unit"><Select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}><option>cu ft</option><option>sq ft</option><option>sheets</option><option>pieces</option></Select></Field>
            </div>

            <div className="listing-two-fields">
              <Field label="Available stock *"><input required type="number" min="0" placeholder="420" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></Field>
              <Field label="Min order qty (MOQ)"><input type="number" min="1" placeholder="10" value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} /></Field>
            </div>

            <div className="listing-two-fields">
              <Field label="Species / Material"><input placeholder="e.g. Burmese Teak" value={form.species} onChange={(e) => setForm({ ...form, species: e.target.value })} /></Field>
              <Field label="Dimensions"><input placeholder="e.g. 8ft x 4ft x 18mm" value={form.dimensions} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} /></Field>
            </div>

            <div className="listing-two-fields">
              <Field label="Moisture level"><input placeholder="e.g. Kiln Dried 10%" value={form.moisture} onChange={(e) => setForm({ ...form, moisture: e.target.value })} /></Field>
              <Field label="Finish"><input placeholder="e.g. Smooth Sanded" value={form.finish} onChange={(e) => setForm({ ...form, finish: e.target.value })} /></Field>
            </div>

            <Field label="Product description"><textarea placeholder="Describe quality, usage, treatment & delivery..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>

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
              <Select value={listing.categoryId} onChange={(e) => setListing({ ...listing, categoryId: e.target.value })}>
                <option value="logging-cutting">Logging & Cutting</option>
                <option value="sawmill-processing">Sawmill & Processing</option>
                <option value="custom-manufacturing">Custom Manufacturing</option>
                <option value="interior-woodwork">Interior & Woodwork</option>
                <option value="transport-logistics">Transport & Logistics</option>
                <option value="wood-recycling">Wood Waste & Recycling</option>
              </Select>
            </Field>
            <div className="listing-two-fields">
              <Field label="City"><input required value={listing.city} onChange={(e) => setListing({ ...listing, city: e.target.value })} /></Field>
              <Field label="Location"><input required value={listing.location} onChange={(e) => setListing({ ...listing, location: e.target.value })} /></Field>
            </div>
            <div className="listing-two-fields">
              <Field label="Rate"><input required type="number" min="0" value={listing.rate} onChange={(e) => setListing({ ...listing, rate: e.target.value })} /></Field>
              <Field label="Rate unit"><Select value={listing.rateUnit} onChange={(e) => setListing({ ...listing, rateUnit: e.target.value })}><option>per CFT</option><option>per sq ft</option><option>per sq m</option><option>per trip</option><option>per day</option><option>per piece</option></Select></Field>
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
