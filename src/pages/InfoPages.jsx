import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { getProduct } from '../data/catalog.js'
import '../styles/info-pages.css'

const aboutText = 'VK LIGHTS company information will be added when verified details are available. The categories and catalogue pages currently provide a reference for the site structure; catalogue entries are not confirmed VK LIGHTS inventory.'

export function AboutPage() {
  return <article className="vk-info-page vk-about-page"><span>VK LIGHTS LIGHTING</span><h1>About VK LIGHTS</h1><p>{aboutText}</p><a href="/categories">Explore our categories <ArrowRight size={16} /></a></article>
}

export function ContactPage() {
  const productSlug = new URLSearchParams(window.location.search).get('product') || ''
  const product = productSlug ? getProduct(productSlug) : null
  const [status, setStatus] = useState('')
  const [invalid, setInvalid] = useState(false)

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      setInvalid(true)
      setStatus('Enter a valid email address and a message.')
      return
    }
    setInvalid(false)
    setStatus('Your enquiry is ready. Sending enquiries is pending backend integration; nothing has been sent.')
  }

  return <section className="vk-info-page vk-contact-page"><span>VK LIGHTS LIGHTING</span><h1>Contact Us</h1><p>Send an enquiry about lighting categories or project requirements. Contact details and enquiry delivery will be added after verification.</p><div className="vk-contact-layout"><div className="vk-contact-details"><p>VK LIGHTS contact information will be published when verified.</p><a href="/products">Browse products <ArrowRight size={15} /></a></div><form className="vk-contact-form" onSubmit={submit} noValidate><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required aria-invalid={invalid} /></label><label>Message<textarea name="message" rows="5" required defaultValue={product ? `I would like to know more about ${product.name}.` : ''} aria-invalid={invalid} /></label><button type="submit">Send enquiry <ArrowRight size={16} /></button><p role="status">{status}</p></form></div></section>
}
