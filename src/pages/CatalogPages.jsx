import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Search } from 'lucide-react'
import CatalogSidebar from '../components/catalog/CatalogSidebar.jsx'
import ProductCard from '../components/catalog/ProductCard.jsx'
import { catalogCategories, catalogProducts, categoryHref, getCategory, getCategoryChildren, getCategoryProducts, getProduct, getRootCategories, quoteItemFromProduct } from '../data/catalog.js'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import '../styles/catalog.css'

const PAGE_SIZE = 24

function ProductListing({ category }) {
  const params = new URLSearchParams(window.location.search)
  const initialQuery = params.get('q') || ''
  const initialPage = Math.max(1, Number(params.get('page')) || 1)
  const [query, setQuery] = useState(initialQuery)
  const [sort, setSort] = useState('featured')
  const products = category ? getCategoryProducts(category.slug) : catalogProducts
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    const result = products.filter((product) => !normalized || `${product.name} ${product.categories.map((item) => item.name).join(' ')}`.toLowerCase().includes(normalized))
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'name-desc') result.sort((a, b) => b.name.localeCompare(a.name))
    return result
  }, [products, query, sort])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const page = Math.min(initialPage, pageCount)
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const subcategories = category ? getCategoryChildren(category) : []

  function submitSearch(event) {
    event.preventDefault()
    const next = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''
    window.location.assign(`${category ? categoryHref(category) : '/products'}${next}`)
  }

  return <div className="vk-catalog-page">
    <div className="vk-catalog-title"><span>VK LIGHTS · REFERENCE CATALOGUE</span><h1>{category ? category.name : 'All Products'}</h1><p>{category ? `${filtered.length} reference entries in ${category.name}` : `${filtered.length} reference catalogue entries`}</p></div>
    <p className="vk-catalog-provenance">Public reference catalogue for layout demonstration only. These entries are not verified VK LIGHTS inventory; availability and specifications are unconfirmed.</p>
    <div className="vk-catalog-layout"><CatalogSidebar activeSlug={category?.slug} />
      <section className="vk-catalog-results" aria-label={category ? `${category.name} products` : 'Products'}>
        {subcategories.length > 0 && <nav className="vk-subcategory-links" aria-label={`${category.name} subcategories`}>{subcategories.map((child) => <a href={categoryHref(child)} key={child.id}>{child.name}<span>{child.count}</span></a>)}</nav>}
        <div className="vk-catalog-toolbar"><form className="vk-catalog-search" onSubmit={submitSearch}><Search size={17} /><input aria-label="Search products" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} /><button type="submit">Search</button></form><label>Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="name">Name: A to Z</option><option value="name-desc">Name: Z to A</option></select></label></div>
        {visible.length ? <div className="vk-product-grid">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="vk-catalog-empty"><h2>No matching products</h2><p>Try another product name or category.</p></div>}
        {pageCount > 1 && <nav className="vk-pagination" aria-label="Product pages">{page > 1 && <a href={`${category ? categoryHref(category) : '/products'}?page=${page - 1}${query ? `&q=${encodeURIComponent(query)}` : ''}`}><ArrowLeft size={15} /> Previous</a>}<span>Page {page} of {pageCount}</span>{page < pageCount && <a href={`${category ? categoryHref(category) : '/products'}?page=${page + 1}${query ? `&q=${encodeURIComponent(query)}` : ''}`}>Next <ArrowRight size={15} /></a>}</nav>}
      </section>
    </div>
  </div>
}

export function ProductsPage() { return <ProductListing /> }

export function CategoryPage({ slug }) {
  const category = getCategory(slug)
  if (!category) return <NotFoundPage />
  return <ProductListing category={category} />
}

export function ProductPage({ slug }) {
  const { addItem, items } = useQuoteCart()
  const product = getProduct(slug)
  if (!product) return <NotFoundPage />
  const image = product.images[0]
  const description = product.shortDescription.replace(/<br\s*\/?\s*>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8211;/g, '\u2013').replace(/&#8217;/g, '\u2019').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  const related = product.categories.map((item) => catalogCategories.find((category) => category.slug === item.slug)).filter(Boolean)
  return <section className="vk-product-detail">
    <a className="vk-back-link" href="/products"><ArrowLeft size={15} /> All products</a>
    <p className="vk-catalog-provenance">Public reference listing only; not verified VK LIGHTS inventory. Availability and specifications are unconfirmed.</p>
    <div className="vk-product-detail-layout"><div className="vk-product-detail-photo">{image ? <img src={image} alt={product.name} /> : <span>{product.name}</span>}</div><div className="vk-product-detail-copy"><span>PUBLIC REFERENCE ENTRY</span><h1>{product.name}</h1>{related.length > 0 && <div className="vk-product-categories">{related.map((category) => <a key={category.id} href={categoryHref(category)}>{category.name}</a>)}</div>}{description && <p>{description}</p>}<button className="vk-detail-quote" type="button" aria-pressed={items.some((item) => item.id === product.id)} onClick={() => addItem(quoteItemFromProduct(product, image))}>{items.some((item) => item.id === product.id) ? 'Added to quote' : 'Add to quote'} {items.some((item) => item.id === product.id) ? <Check size={16} /> : <ArrowRight size={16} />}</button><small>This public reference listing is not verified VK LIGHTS inventory.</small></div></div>
  </section>
}

export function CategoriesPage() {
  const roots = getRootCategories()
  return <div className="vk-catalog-page"><div className="vk-catalog-title"><span>VK LIGHTS · CATEGORY REFERENCE</span><h1>Product Categories</h1><p>Browse the initial VK LIGHTS category structure.</p></div><p className="vk-catalog-provenance">Public categories and catalogue data are reference material; product entries are not verified VK LIGHTS inventory.</p><div className="vk-category-index">{roots.map((category) => <section key={category.id}><h2><a href={categoryHref(category)}>{category.name}<span>{category.count}</span></a></h2>{getCategoryChildren(category).length > 0 && <div>{getCategoryChildren(category).map((child) => <a key={child.id} href={categoryHref(child)}>{child.name}<span>{child.count}</span></a>)}</div>}</section>)}</div></div>
}

export function NotFoundPage() {
  return <div className="vk-catalog-empty vk-not-found"><span>404</span><h1>Page not found</h1><p>That page is not available in this catalogue.</p><a href="/products">Browse products</a></div>
}
