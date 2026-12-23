import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import { getRootCategories, getCategoryChildren, categoryHref } from '../data/catalog.js'
import QuoteDrawer from './QuoteDrawer.jsx'
import '../styles/header.css'

const menuItems = [
  { label: 'Products', href: '/products' }, { label: 'NXT Series', href: '/categories/nxt' },
  { label: 'Categories', href: '/categories' }, { label: 'About Us', href: '/about' }, { label: 'Contact', href: '/contact' },
]
const productMenuOrder = ['cob-lights', 'general-lights', 'hanging-lights', 'outdoor-lights', 'premium-mirror-lights', 'profiles', 'strip-lights-accessories', 'surface-lights', 'track-lights', 'nxt']

function ProductMenuCategory({ category, expanded, onToggle }) {
  const children = getCategoryChildren(category)
  const panelId = `vk-mega-${category.slug}`
  const count = category.count || children.reduce((total, child) => total + child.count, 0)
  const name = category.slug === 'cob-lights' ? 'COB LIGHT' : category.slug === 'nxt' ? 'NXT SERIES' : category.name

  return <section className={`vk-mega-category${expanded ? ' is-expanded' : ''}`}>
    <button className="vk-mega-category-trigger" type="button" aria-expanded={expanded} aria-controls={panelId} onClick={onToggle}>
      <span>{name} <small>{count}</small></span>
      <ChevronDown size={15} aria-hidden="true" />
    </button>
    <div className="vk-mega-category-links" id={panelId} hidden={!expanded}>
      {children.length ? children.map((child) => <a href={categoryHref(child)} key={child.id}>{child.name}<ArrowRight size={13} aria-hidden="true" /></a>) : <a href={categoryHref(category)}>Browse {name}<ArrowUpRight size={13} aria-hidden="true" /></a>}
    </div>
  </section>
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeMenuCategory, setActiveMenuCategory] = useState('cob-lights')
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const drawerRef = useRef(null)
  const cartDrawerRef = useRef(null)
  const triggerRef = useRef(null)
  const productsNavRef = useRef(null)
  const { totalQuantity } = useQuoteCart()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update(); window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const openCart = () => { setIsOpen(false); setCartOpen(true) }
    window.addEventListener('vk:open-quote-cart', openCart)
    return () => window.removeEventListener('vk:open-quote-cart', openCart)
  }, [])
  useEffect(() => {
    if (!megaOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMegaOpen(false)
    }
    const closeOnOutsideClick = (event) => {
      if (!productsNavRef.current?.contains(event.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
    }
  }, [megaOpen])
  useEffect(() => {
    const open = isOpen || cartOpen
    if (!open) return undefined
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const activeDrawer = isOpen ? drawerRef.current : cartDrawerRef.current
    activeDrawer?.focus()
    const escape = (event) => {
      if (event.key === 'Escape') { setIsOpen(false); setCartOpen(false); return }
      if (event.key !== 'Tab' || !activeDrawer) return
      const focusable = [...activeDrawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])')].filter((element) => element.offsetParent !== null)
      if (!focusable.length) return
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus() }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus() }
    }
    document.addEventListener('keydown', escape)
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', escape); if (isOpen) triggerRef.current?.focus() }
  }, [isOpen, cartOpen])

  function submitSearch(event) {
    event.preventDefault()
    const value = query.trim()
    window.location.assign(value ? `/products?q=${encodeURIComponent(value)}` : '/products')
  }

  return <>
    <header className={`vk-header${scrolled ? ' is-scrolled' : ''}`}>
      <button ref={triggerRef} className="vk-menu-trigger" type="button" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} onClick={() => { setIsOpen((open) => !open); setMegaOpen(false) }}><Menu size={20} strokeWidth={1.5} aria-hidden="true" /></button>
      <a className="vk-logo" href="/" aria-label="VK LIGHTS home"><img src="/vk-lights-logo.svg" alt="" /></a>
      <nav className="vk-primary-nav" aria-label="Main navigation">
        <div className={`vk-products-nav${megaOpen ? ' is-open' : ''}`} ref={productsNavRef}>
          <button type="button" aria-expanded={megaOpen} aria-controls="vk-products-menu" onClick={() => setMegaOpen((open) => { if (!open) setActiveMenuCategory('cob-lights'); return !open })}>Products <ChevronDown size={14} aria-hidden="true" /></button>
          <div className="vk-mega-menu" id="vk-products-menu" role="region" aria-label="Product categories" hidden={!megaOpen}>
            <div className="vk-mega-heading"><span>EXPLORE THE COLLECTION</span><button type="button" aria-label="Close product categories" onClick={() => setMegaOpen(false)}><X size={17} /></button></div>
            <div className="vk-mega-categories">{(() => {
              const ordered = getRootCategories().sort((a, b) => productMenuOrder.indexOf(a.slug) - productMenuOrder.indexOf(b.slug))
              const columns = [ordered.filter((_, index) => index % 2 === 0), ordered.filter((_, index) => index % 2 === 1)]
              return columns.map((column, colIndex) => (
                <div className="vk-mega-column" key={`mega-col-${colIndex}`}>
                  {column.map((category) => <ProductMenuCategory
                    category={category}
                    key={category.id}
                    expanded={activeMenuCategory === category.slug}
                    onToggle={() => setActiveMenuCategory((active) => active === category.slug ? null : category.slug)}
                  />)}
                </div>
              ))
            })()}</div>
            <div className="vk-mega-bottom"><span>Looking for a specific light?</span><a href="/products">BROWSE PRODUCTS <ArrowUpRight size={14} /></a></div>
          </div>
        </div>
        <a href="/categories">Categories</a><a href="/categories/nxt">NXT Series</a>
      </nav>
      <form className={`vk-search${mobileSearchOpen ? ' is-open' : ''}`} role="search" onSubmit={submitSearch}>
        <button className="vk-search-toggle" type="button" aria-label={mobileSearchOpen ? 'Close search' : 'Open search'} onClick={() => setMobileSearchOpen((open) => !open)}><Search size={17} aria-hidden="true" /></button><input aria-label="Search products" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} />
        {query && <button className="vk-search-clear" type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}<button className="vk-search-submit" type="submit" aria-label="Submit search"><ArrowUpRight size={16} /></button>
      </form>
      <button className="vk-cart-trigger" type="button" aria-label={`Open quote cart, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`} onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><span>Quote</span><b>{totalQuantity}</b></button>
    </header>
    <div className={`vk-drawer-backdrop${isOpen ? ' is-open' : ''}`} aria-hidden={!isOpen} onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false) }}>
      <aside className="vk-drawer" ref={drawerRef} tabIndex="-1" aria-label="Navigation menu" aria-modal="true" role="dialog">
        <div className="vk-drawer-top"><a href="/" className="vk-wordmark" aria-label="VK LIGHTS home"><img src="/vk-lights-logo.svg" alt="" /></a><button type="button" className="vk-drawer-close" aria-label="Close navigation" onClick={() => setIsOpen(false)}><X /></button></div>
        <p className="vk-drawer-kicker">VK LIGHTS / LIGHTING</p><h2>Light shapes<br />experience.</h2>
        <nav className="vk-drawer-links" aria-label="VK LIGHTS links">{menuItems.map((item, index) => <a href={item.href} key={item.label} onClick={() => setIsOpen(false)}><span className="vk-drawer-index">0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={17} /></a>)}</nav>
        <span className="vk-drawer-email">VK LIGHTS · ENQUIRIES THROUGH CONTACT</span>
      </aside>
    </div>
    <QuoteDrawer open={cartOpen} onClose={() => setCartOpen(false)} drawerRef={cartDrawerRef} />
  </>
}
