import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, MoveRight, Plus, X } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import Reveal from './Reveal.jsx'
import '../styles/featured-products.css'

const productPhotos = Object.fromEntries(
  vkAssets.productPhotographs.bestInClass.map((item) => [item.model, item.src])
)

const products = [
  {
    id: 'vk-sl-622',
    code: 'VK-SL-622',
    place: 'WASHROOMS',
    category: 'COB Water Resistant',
    image: productPhotos['vk-SL-622'],
    desc: 'A compact IP65 architectural surface light built for clean, even illumination in washrooms and sheltered spaces.',
    specs: {
      wattage: '12W',
      cct: '3000K / 4000K',
      ip: 'IP65 Sealed',
      beam: '36° Anti-Glare',
      finish: 'Matte Black',
      warranty: '5 Years',
    },
  },
  {
    id: 'vk-sl-618',
    code: 'VK-SL-618',
    place: 'BEDROOM, LIVING AREA, DINING',
    category: 'COB General Lights',
    image: productPhotos['vk-SL-618'],
    desc: 'A refined recessed downlight with warm gold inner reflector that integrates seamlessly into living interiors.',
    specs: {
      wattage: '15W',
      cct: '2700K / 3000K',
      ip: 'IP20',
      beam: '24° Precision',
      finish: 'Black · Gold Trim',
      warranty: '5 Years',
    },
  },
  {
    id: 'vk-wl-456',
    code: 'VK-WL-456',
    place: 'OUTDOOR COVERED',
    category: 'Outdoor Wall Lights',
    image: productPhotos['vk-WL-456'],
    desc: 'Bidirectional up-down architectural wall lamp engineered for porches, columns, and covered facades.',
    specs: {
      wattage: '2 × 6W',
      cct: '3000K Warm',
      ip: 'IP65 Weatherproof',
      beam: 'Dual Up-Down',
      finish: 'Anthracite Grey',
      warranty: '5 Years',
    },
  },
  {
    id: 'vk-bl-410',
    code: 'VK-BL-410',
    place: 'OUTDOOR',
    category: 'Outdoor Base Light',
    image: productPhotos['vk-BL-410'],
    desc: 'Heavy-duty recessed inground luminaire with SS316 bezel for guiding steps, paths, and architectural thresholds.',
    specs: {
      wattage: '7W',
      cct: '3000K Warm',
      ip: 'IP67 Submersible',
      beam: '30° Focused',
      finish: 'SS316 · Black Body',
      warranty: '5 Years',
    },
  },
  {
    id: 'vk-ww-475',
    code: 'VK-WW-475',
    place: 'WALL WASHER',
    category: 'Architectural Linear',
    image: productPhotos['vk-WW-475'],
    desc: 'Controlled linear asymmetric grazing luminaire designed to elevate textured stone, plaster, and timber walls.',
    specs: {
      wattage: '24W',
      cct: '3000K Warm',
      ip: 'IP65 Outdoor',
      beam: '15° × 45° Graze',
      finish: 'Anodised Grey',
      warranty: '5 Years',
    },
  },
]

const cctOptions = ['2700K Warm', '3000K Neutral', '4000K Cool']
const finishOptions = ['Matte Black', 'Architectural White', 'Anodised Grey']

export default function FeaturedProducts() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewerProduct, setViewerProduct] = useState(null)
  const [selectedCct, setSelectedCct] = useState(cctOptions[1])
  const [selectedFinish, setSelectedFinish] = useState(finishOptions[0])
  const [qty, setQty] = useState(1)
  const { addItem } = useQuoteCart()
  const activeProduct = products[activeIndex]

  useEffect(() => {
    if (!viewerProduct) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setViewerProduct(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [viewerProduct])

  const openViewer = (product) => {
    setSelectedCct(cctOptions[1])
    setSelectedFinish(finishOptions[0])
    setQty(1)
    setViewerProduct(product)
  }

  const move = (delta) => {
    setActiveIndex((index) => (index + delta + products.length) % products.length)
  }

  const handleAddToQuote = (product, { openDrawer = false, quantity = 1, cct, finish } = {}) => {
    const specParts = [product.specs.wattage, product.specs.ip, product.specs.beam]
    if (cct) specParts.push(cct)
    if (finish) specParts.push(finish)
    const itemId = cct || finish ? `${product.id}-${cct || ''}-${finish || ''}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-') : product.id
    addItem({
      id: itemId,
      name: `${product.code} — ${product.category}`,
      sku: product.code,
      category: product.category,
      image: product.image,
      specs: specParts.join(' · '),
      qty: quantity,
    })
    if (openDrawer) {
      window.dispatchEvent(new CustomEvent('vk:open-quote-cart'))
    }
  }

  const handleSelectCard = (index) => {
    setActiveIndex(index)
    const section = document.getElementById('product-spotlight')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return <>
    <section id="product-spotlight" className="vk-feature" aria-label="Featured architectural light">
      <div className="vk-feature-shell vk-feature-grid">
        <Reveal className="vk-feature-media">
          <button
            type="button"
            className="vk-feature-image-hit"
            aria-label={`Open ${activeProduct.code} specs viewer`}
            onClick={() => openViewer(activeProduct)}
          >
            <div className="vk-feature-image-stack">
              {products.map((item, idx) => (
                <img
                  key={item.code}
                  className={idx === activeIndex ? 'is-active' : ''}
                  src={item.image}
                  alt={`${item.code} ${item.place}`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
          </button>
          <div className="vk-feature-nav">
            <button type="button" aria-label="Previous product" onClick={() => move(-1)}>
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <span>{String(activeIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}</span>
            <button type="button" aria-label="Next product" onClick={() => move(1)}>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <Reveal className="vk-feature-copy">
          <div className="vk-paper-eyebrow"><span aria-hidden="true" />06 / A considered detail</div>
          <h2>Precision<br /><em>Architectural Light</em></h2>
          <p>{activeProduct.desc}</p>
          <div className="vk-feature-spec-grid">
            <div><span>Wattage</span><strong>{activeProduct.specs.wattage}</strong></div>
            <div><span>IP Rating</span><strong>{activeProduct.specs.ip}</strong></div>
            <div><span>Beam</span><strong>{activeProduct.specs.beam}</strong></div>
            <div><span>Finish</span><strong>{activeProduct.specs.finish}</strong></div>
          </div>
          <div className="vk-feature-actions-row">
            <button type="button" className="vk-solid-cta" onClick={() => openViewer(activeProduct)}>
              View specs &amp; order <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="vk-text-link"
              onClick={() => handleAddToQuote(activeProduct, { openDrawer: true })}
            >
              Add to quote <MoveRight size={16} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>

    <section id="featured" className="vk-featured" aria-label="Light for every atmosphere">
      <div className="vk-feature-shell">
        <Reveal className="vk-featured-heading">
          <div>
            <div className="vk-paper-eyebrow"><span aria-hidden="true" />07 / Made for spaces</div>
            <h2>Light for every atmosphere</h2>
          </div>
          <a className="vk-text-link" href="/categories">
            View all categories <MoveRight size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="vk-featured-grid">
          {products.map((item, idx) => (
            <article className="vk-featured-card" key={item.code}>
              <div className="vk-featured-card-frame">
                <div className="vk-featured-image">
                  <button
                    type="button"
                    className="vk-featured-image-hit"
                    onClick={() => handleSelectCard(idx)}
                    aria-label={`Select ${item.code} ${item.place}`}
                  >
                    <img src={item.image} alt={`${item.code} ${item.place}`} loading="lazy" />
                  </button>
                  <button
                    type="button"
                    className="vk-card-quote-bar"
                    onClick={() => handleAddToQuote(item, { openDrawer: true })}
                  >
                    Add to quote
                  </button>
                  <span className="vk-card-number">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div className="vk-featured-card-copy">
                  <strong>{item.code}</strong>
                  <span>{item.place}</span>
                  <small>{item.specs.wattage} · {item.specs.ip}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    {viewerProduct && (
      <div className="vk-viewer-layer" role="dialog" aria-modal="true" aria-label={`${viewerProduct.code} product details`}>
        <button type="button" className="vk-viewer-scrim" aria-label="Close product details" onClick={() => setViewerProduct(null)} />
        <div className="vk-product-viewer">
          <div className="vk-viewer-media">
            <img src={viewerProduct.image} alt={`${viewerProduct.code} ${viewerProduct.place}`} />
          </div>
          <div className="vk-viewer-copy">
            <div className="vk-viewer-head">
              <div className="vk-paper-eyebrow"><span aria-hidden="true" />{viewerProduct.category}</div>
              <button type="button" className="vk-viewer-close" aria-label="Close product details" onClick={() => setViewerProduct(null)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <strong>{viewerProduct.code}</strong>
            <h2>{viewerProduct.place}</h2>
            <p>{viewerProduct.desc}</p>
            <div className="vk-viewer-specs-table">
              <div><span>Power</span><b>{viewerProduct.specs.wattage}</b></div>
              <div><span>IP Rating</span><b>{viewerProduct.specs.ip}</b></div>
              <div><span>Beam</span><b>{viewerProduct.specs.beam}</b></div>
              <div><span>Warranty</span><b>{viewerProduct.specs.warranty}</b></div>
            </div>
            <div className="vk-viewer-option-group">
              <span>Color Temperature</span>
              <div>
                {cctOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={selectedCct === option ? 'is-selected' : ''}
                    onClick={() => setSelectedCct(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="vk-viewer-option-group">
              <span>Finish</span>
              <div>
                {finishOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={selectedFinish === option ? 'is-selected' : ''}
                    onClick={() => setSelectedFinish(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="vk-viewer-buy-row">
              <div className="vk-qty-stepper">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((n) => Math.max(1, n - 1))}>
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span>{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((n) => n + 1)}>
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="vk-solid-cta"
                onClick={() => {
                  handleAddToQuote(viewerProduct, {
                    openDrawer: true,
                    quantity: qty,
                    cct: selectedCct,
                    finish: selectedFinish,
                  })
                  setViewerProduct(null)
                }}
              >
                Add to quote <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button type="button" className="vk-outline-cta" onClick={() => setViewerProduct(null)}>
                Continue browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
}
