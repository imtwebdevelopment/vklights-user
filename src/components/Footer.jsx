import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Download, MessageCircle, Phone } from 'lucide-react'
import '../styles/footer.css'

// Contact details shown in the footer. Update with VK LIGHTS's verified details when available.
const CONTACT = {
  email: 'info@vklights.in',
  phone: '+91 80 4112 4313',
  expert: '18004251969',
  whatsapp: '1800228222',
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
        <a href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>{CONTACT.phone}</a>
        <div className="vk-footer-contact-card" aria-label="Talk to VK LIGHTS">
          <a className="vk-footer-contact-row" href={`tel:${CONTACT.expert}`}>
            <span className="vk-footer-contact-icon" aria-hidden="true"><Phone size={25} strokeWidth={1.8} fill="currentColor" /></span>
            <span><small>Talk to our Expert</small><b>{CONTACT.expert}</b></span>
          </a>
          <a className="vk-footer-contact-row" href={`https://wa.me/91${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <span className="vk-footer-contact-icon" aria-hidden="true"><MessageCircle size={27} strokeWidth={1.6} /></span>
            <span><small>WhatsApp</small><b>{CONTACT.whatsapp}</b></span>
          </a>
        </div>
      </div>
    </div>

    <div className="vk-footer-inner">
      <div className="vk-footer-bar">
        <span>© {new Date().getFullYear()} VK LIGHTS / Designed for the brighter side of life</span>
        <span>© {new Date().getFullYear()} VK LIGHTS | All rights reserved.</span>
      </div>
    </div>

    <button className="vk-back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={19} aria-hidden="true" /></button>
  </footer>
}
