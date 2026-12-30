import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Header from '../../components/layout/Header'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import { useStore } from '../../store/useStore'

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
    <div className="phone-page">
      <Header title="Listings & inventory" subtitle="Manage products and services" back />
      <div className="page-content seller-listings-page">
        <div className="seller-listing-toggle">
          <button type="button" className={listingMode === 'product' ? 'active' : ''} onClick={() => setListingMode('product')}>Products</button>
          <button type="button" className={listingMode === 'service' ? 'active' : ''} onClick={() => setListingMode('service')}>Services</button>
        </div>

        {listingMode === 'product' ? (
          <>
            <button className="add-product" onClick={() => setSheet(true)}><Plus /> Add product</button>
            {inventory.map((item) => (
              <article className="inventory-card" key={item.id}>
                <div><h3>{item.name}</h3><p>₹{item.price.toLocaleString('en-IN')} / {item.unit}</p></div>
                <div><strong>{item.stock}</strong><span>{item.unit}</span></div>
                <button className={item.status === 'Low stock' ? 'low' : ''} onClick={() => updateInventory(item.id, { status: item.status === 'In stock' ? 'Low stock' : 'In stock' })}>{item.status}</button>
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
          <form className="bottom-sheet" onSubmit={submit}>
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
          <form className="bottom-sheet provider-listing-sheet" onSubmit={submitListing}>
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
