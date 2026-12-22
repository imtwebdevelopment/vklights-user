import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { productHref, quoteItemFromProduct } from '../../data/catalog.js'
import { useQuoteCart } from '../../context/QuoteCartContext.jsx'

export default function ProductCard({ product }) {
  const image = product.images[0]
  const { addItem, items } = useQuoteCart()
  const [added, setAdded] = useState(false)
  const isInCart = items.some((item) => item.id === product.id)
  return <article className="vk-product-card">
    <a className="vk-product-image" href={productHref(product)} aria-label={`View ${product.name}`}>
      {image ? <img src={image} alt={product.name} loading="lazy" /> : <span className="vk-product-image-empty">{product.name}</span>}
    </a>
    <div className="vk-product-card-meta"><h2><a href={productHref(product)}>{product.name}</a></h2><a className="vk-product-view" href={productHref(product)}>View product <ArrowUpRight size={15} /></a></div>
    <button className="vk-product-quote" type="button" aria-pressed={isInCart || added} onClick={() => { addItem(quoteItemFromProduct(product, image)); setAdded(true) }}>{isInCart || added ? 'Added to quote' : 'Add to quote'} {isInCart || added ? <Check size={14} /> : <ArrowUpRight size={14} />}</button>
  </article>
}
