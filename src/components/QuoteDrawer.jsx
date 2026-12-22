import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleCheck, Minus, Plus, Printer, ShoppingBag, X } from 'lucide-react'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import '../styles/quote.css'

const EMPTY_DETAILS = { name: '', email: '', phone: '', company: '', city: '', notes: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+\d][\d\s()-]{7,}$/

function validateDetails(details) {
  const errors = {}
  if (!details.name.trim()) errors.name = 'Please enter your full name.'
  if (!emailPattern.test(details.email.trim())) errors.email = 'Enter a valid work email address.'
  if (!phonePattern.test(details.phone.trim())) errors.phone = 'Enter a valid phone number.'
  if (!details.city.trim()) errors.city = 'Please enter the delivery city and address.'
  return errors
}

export default function QuoteDrawer({ open, onClose, drawerRef }) {
  const { items, changeQty, removeItem, clear } = useQuoteCart()
  const [step, setStep] = useState(1)
  const [details, setDetails] = useState(EMPTY_DETAILS)
  const [errors, setErrors] = useState({})
  const [reference, setReference] = useState('')
  const [submitted, setSubmitted] = useState(EMPTY_DETAILS)

  const totalUnits = items.reduce((total, item) => total + (item.qty || 1), 0)

  // Reopening the drawer always starts from the cart (or the empty state),
  // never from a stale details, confirmation or empty screen.
  useEffect(() => {
    if (!open) return
    setStep(1)
    setErrors({})
    const frame = window.requestAnimationFrame(() => drawerRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [open, drawerRef])

  useEffect(() => {
    if (!items.length && step !== 1) setStep(1)
  }, [items.length, step])

  function updateField(field, value) {
    setDetails((current) => ({ ...current, [field]: value }))
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current))
  }

  function submitDetails(event) {
    event.preventDefault()
    const nextErrors = validateDetails(details)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementById(`vk-quote-${firstInvalid}`)?.focus()
      return
    }
    const year = new Date().getFullYear()
    const number = Math.floor(1000 + Math.random() * 9000)
    setReference(`LW-${year}-${number}`)
    setSubmitted({ ...details })
    setStep(3)
  }

  function finish() {
    clear()
    setStep(1)
    setDetails(EMPTY_DETAILS)
    setErrors({})
    setReference('')
    setSubmitted(EMPTY_DETAILS)
    onClose()
  }

  function handlePrint() {
    window.print()
  }

  const heading = step === 1 ? 'Your selection' : step === 2 ? 'Project & Delivery Details' : 'Request Confirmed'

  return <div className={`vk-quote-backdrop${open ? ' is-open' : ''}`} aria-hidden={!open} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <aside ref={drawerRef} className="vk-quote-drawer" tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="vk-quote-title">
      <div className="vk-quote-head">
        <div>
          <span className="vk-quote-eyebrow"><i aria-hidden="true" />QUOTE &amp; ORDER WORKFLOW</span>
          <h2 id="vk-quote-title">{heading}{step === 1 && totalUnits > 0 && <sup>{totalUnits}</sup>}</h2>
        </div>
        <button type="button" className="vk-quote-close" aria-label="Close quote cart" onClick={onClose}><X size={22} aria-hidden="true" /></button>
      </div>

      <div className="vk-quote-steps" aria-label="Checkout steps">
        <span className={step >= 1 ? 'is-active' : ''}><b>1</b> Cart</span>
        <span className={step >= 2 ? 'is-active' : ''}><b>2</b> Details</span>
        <span className={step >= 3 ? 'is-active' : ''}><b>3</b> Confirmed</span>
      </div>

      {step === 1 && (items.length ? <>
        <div className="vk-quote-items">
          {items.map((item) => <div className="vk-quote-item" key={item.id}>
            <div className="vk-quote-thumb">{item.image ? <img src={item.image} alt={item.name} /> : <ShoppingBag size={22} aria-hidden="true" />}</div>
            <div className="vk-quote-meta">
              <strong>{item.name}</strong>
              {item.category && <span>{item.category}</span>}
              {item.variant && <small>{item.variant}</small>}
              <div className="vk-quote-qty">
                <button type="button" aria-label={`Decrease quantity for ${item.name}`} onClick={() => changeQty(item.id, -1)}><Minus size={12} aria-hidden="true" /></button>
                <span aria-live="polite">{item.qty || 1}</span>
                <button type="button" aria-label={`Increase quantity for ${item.name}`} onClick={() => changeQty(item.id, 1)}><Plus size={12} aria-hidden="true" /></button>
              </div>
            </div>
            <button type="button" className="vk-quote-remove" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)}><X size={15} aria-hidden="true" /></button>
          </div>)}
        </div>
        <div className="vk-quote-footer">
          <div className="vk-quote-summary"><span>Total fixtures requested</span><strong>{totalUnits} {totalUnits === 1 ? 'unit' : 'units'}</strong></div>
          <div className="vk-quote-actions">
            <button type="button" className="vk-quote-btn is-outline" onClick={onClose}>Continue shopping</button>
            <button type="button" className="vk-quote-btn is-solid" onClick={() => setStep(2)}>Proceed to details <ArrowRight size={14} aria-hidden="true" /></button>
          </div>
        </div>
      </> : <div className="vk-quote-empty">
        <ShoppingBag size={34} strokeWidth={1.2} aria-hidden="true" />
        <p>No products in the cart.</p>
        <span>Add a product from the categories, architectural visualiser, or featured gallery to begin an enquiry.</span>
        <a className="vk-quote-btn is-solid" href="/products" onClick={onClose}>Explore products <ArrowRight size={15} aria-hidden="true" /></a>
      </div>)}

      {step === 2 && <form className="vk-quote-details" noValidate onSubmit={submitDetails}>
        <div className="vk-quote-fields">
          <label htmlFor="vk-quote-name">Full name *
            <input id="vk-quote-name" name="name" autoComplete="name" placeholder="Arjun Rao" value={details.name} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'vk-quote-name-error' : undefined} onChange={(event) => updateField('name', event.target.value)} />
            {errors.name && <em id="vk-quote-name-error" role="alert">{errors.name}</em>}
          </label>
          <label htmlFor="vk-quote-email">Work email *
            <input id="vk-quote-email" name="email" type="email" autoComplete="email" placeholder="arjun@studio.in" value={details.email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'vk-quote-email-error' : undefined} onChange={(event) => updateField('email', event.target.value)} />
            {errors.email && <em id="vk-quote-email-error" role="alert">{errors.email}</em>}
          </label>
          <label htmlFor="vk-quote-phone">Phone number *
            <input id="vk-quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98XXX XXXXX" value={details.phone} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'vk-quote-phone-error' : undefined} onChange={(event) => updateField('phone', event.target.value)} />
            {errors.phone && <em id="vk-quote-phone-error" role="alert">{errors.phone}</em>}
          </label>
          <label htmlFor="vk-quote-company">Company / Architecture firm
            <input id="vk-quote-company" name="company" autoComplete="organization" placeholder="Studio / Residence name" value={details.company} onChange={(event) => updateField('company', event.target.value)} />
          </label>
          <label htmlFor="vk-quote-city">Delivery city &amp; address *
            <input id="vk-quote-city" name="city" autoComplete="street-address" placeholder="Bengaluru, Karnataka" value={details.city} aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? 'vk-quote-city-error' : undefined} onChange={(event) => updateField('city', event.target.value)} />
            {errors.city && <em id="vk-quote-city-error" role="alert">{errors.city}</em>}
          </label>
          <label htmlFor="vk-quote-notes">Project notes (optional)
            <textarea id="vk-quote-notes" name="notes" rows={3} placeholder="Preferred timeline, dimming control (DALI / 0-10V), ceiling height..." value={details.notes} onChange={(event) => updateField('notes', event.target.value)} />
          </label>
        </div>
        <div className="vk-quote-footer">
          <div className="vk-quote-actions">
            <button type="button" className="vk-quote-btn is-outline" onClick={() => setStep(1)}><ArrowLeft size={14} aria-hidden="true" /> Back to cart</button>
            <button type="submit" className="vk-quote-btn is-solid">Submit quote request <Check size={14} aria-hidden="true" /></button>
          </div>
        </div>
      </form>}

      {step === 3 && <div className="vk-quote-confirmed">
        <CircleCheck size={46} strokeWidth={1.3} className="vk-quote-confirmed-icon" aria-hidden="true" />
        <span className="vk-quote-ref">Reference: {reference}</span>
        <h3>Your lighting quote request is ready.</h3>
        <p>Thank you, <strong>{submitted.name}</strong>. Our Bengaluru specification desk will send a formal quotation and IES/CAD datasheets to <strong>{submitted.email}</strong>.</p>
        <div className="vk-quote-confirmed-list">
          {items.map((item) => <div key={item.id}>
            <span>{item.qty || 1}× <strong>{item.name}</strong>{item.variant ? ` (${item.variant})` : ''}</span>
            {item.category && <small>{item.category}</small>}
          </div>)}
        </div>
        <div className="vk-quote-confirmed-actions">
          <button type="button" className="vk-quote-btn is-outline" onClick={handlePrint}><Printer size={14} aria-hidden="true" /> Print summary</button>
          <button type="button" className="vk-quote-btn is-solid" onClick={finish}>Done</button>
        </div>
      </div>}
    </aside>
  </div>
}
