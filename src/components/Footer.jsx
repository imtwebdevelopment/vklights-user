import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Download, Phone } from 'lucide-react'
import '../styles/footer.css'

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
  )
}

// Contact details shown in the footer. Update with VK LIGHTS's verified details when available.
const CONTACT = {
  email: 'info@vklights.in',
  expert: '+1 800 555 7890',
  whatsapp: '8970651231',
}

// Social handles are brand-name URLs; update if VK LIGHTS uses different handles.
const SOCIAL_LINKS = [
  { type: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@vklights' },
  { type: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/vklights' },
  { type: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/vklights' },
  { type: 'x', label: 'X', href: 'https://x.com/vklights' },
]

function SocialMark({ type }) {
  if (type === 'youtube') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.4" y="5.4" width="19.2" height="13.2" rx="4" /><path className="vk-social-fill" d="M10.2 9.1l5.1 2.9-5.1 2.9z" /></svg>
  if (type === 'facebook') return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="vk-social-fill" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.8-.1-1.6-.2-2.4-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.8V21z" /></svg>
  if (type === 'instagram') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" /><circle cx="12" cy="12" r="4.1" /><circle className="vk-social-fill" cx="17.8" cy="6.5" r="1" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="vk-social-fill" d="M4 3.8l7.1 8.9L4.4 20h2.3l5.5-5.6 4.5 5.6H20l-7.4-9.3L19 3.8h-2.3l-5 5.2-4.1-5.2z" /></svg>
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [invalid, setInvalid] = useState(false)
  function submitNewsletter(event) {
    event.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    setInvalid(!valid)
    setMessage(valid ? 'Your email is valid. Newsletter submission is pending backend integration; no subscription was sent.' : 'Enter a valid email address to continue.')
  }
  function openQuoteCart() {
    window.dispatchEvent(new CustomEvent('vk:open-quote-cart'))
  }

  return <footer className="vk-footer" aria-label="VK LIGHTS footer">
    <div className="vk-footer-inner vk-footer-top">
      <div className="vk-footer-pitch">
        <span className="vk-footer-eyebrow"><i aria-hidden="true" />08 / Stay connected</span>
        <h2>Stay in touch.</h2>
        <p>Subscribe for new and upcoming products, lighting ideas, and events.</p>
      </div>
      <div className="vk-footer-subscribe">
        <form className="vk-newsletter-form" noValidate onSubmit={submitNewsletter}>
          <label className="vk-newsletter-label" htmlFor="vk-newsletter-email">Your email address</label>
          <div className="vk-newsletter-field">
            <input id="vk-newsletter-email" type="email" required autoComplete="email" placeholder="name@company.com" value={email} aria-required="true" aria-invalid={invalid} aria-describedby="vk-newsletter-note vk-newsletter-status" onChange={(event) => { setEmail(event.target.value); setInvalid(false); setMessage('') }} />
            <button type="submit" aria-label="Subscribe to VK LIGHTS updates"><ArrowUpRight size={22} aria-hidden="true" /></button>
          </div>
          <p id="vk-newsletter-note" className="vk-newsletter-note">By subscribing, you agree to receive VK LIGHTS updates.</p>
          <p id="vk-newsletter-status" className="vk-newsletter-status" role="status">{message}</p>
        </form>
      </div>
    </div>

    <div className="vk-footer-rule" aria-hidden="true" />

    <div className="vk-footer-inner vk-footer-main">
      <div className="vk-footer-brand">
        <a className="vk-footer-logo" href="/" aria-label="VK LIGHTS home"><img src="/vk-lights-logo.svg" alt="" /></a>
        <p>Architectural light for spaces with a point of view.</p>
        <div className="vk-footer-social-pill" aria-label="VK LIGHTS on social media">
          {SOCIAL_LINKS.map((social) => <a key={social.type} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`VK LIGHTS on ${social.label}`}><SocialMark type={social.type} /></a>)}
        </div>
      </div>
      <nav className="vk-footer-col" aria-label="Explore">
        <h3>Explore</h3>
        <a href="/categories">Categories</a>
        <a href="/categories/nxt">NXT Series</a>
        <a href="/products">Featured</a>
        <a href="/contact">Contact</a>
      </nav>
      <nav className="vk-footer-col" aria-label="Resources">
        <h3>Resources</h3>
        <a href="/products"><Download size={16} aria-hidden="true" /> VK LIGHTS brochure</a>
        <a href="/categories/nxt"><Download size={16} aria-hidden="true" /> NXT brochure</a>
        <button type="button" onClick={openQuoteCart}>Open quote cart</button>
      </nav>
      <div className="vk-footer-col vk-footer-connect">
        <h3>Connect</h3>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <div className="vk-footer-contact-card" aria-label="Talk to VK LIGHTS">
          <a className="vk-footer-contact-row" href={`tel:${CONTACT.expert}`}>
            <span className="vk-footer-contact-icon" aria-hidden="true"><Phone size={25} strokeWidth={1.8} fill="currentColor" /></span>
            <span><small>Talk to our Expert</small><b>{CONTACT.expert}</b></span>
          </a>
          <a className="vk-footer-whatsapp-row" href="https://wa.me/918970651231" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp VK LIGHTS">
            <span className="vk-footer-whatsapp-icon" aria-hidden="true"><WhatsAppMark /></span>
            <span><small>WhatsApp</small><b>8970651231</b></span>
          </a>
        </div>
      </div>
    </div>

    <div className="vk-footer-inner">
      <div className="vk-footer-bar">
        <span>© vklights {new Date().getFullYear()} | All rights reserved. </span>
        <span>vklights / designed for the brighter side of life.</span>
      </div>
    </div>

    <button className="vk-back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={19} aria-hidden="true" /></button>
  </footer>
}
