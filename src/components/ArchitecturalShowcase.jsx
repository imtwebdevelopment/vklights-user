import { useEffect, useRef, useState } from 'react'
import { vkAssets } from '../assets/vkAssets.js'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import Reveal from './Reveal.jsx'
import '../styles/architectural-showcase.css'

// x / y are percentages of the showcase image, placed on the lit fixtures
// of the Mediterranean villa twilight photograph (archway soffit, living room, wall sconce, step light, stone wall washer).
const products = [
  { model: 'LW-SL-622', place: 'WASHROOMS', image: vkAssets.productPhotographs.bestInClass[0].src, x: 34.8, y: 47.0, popupLeft: true },
  { model: 'LW-SL-618', place: 'BEDROOM, LIVING AREA, DINING', image: vkAssets.productPhotographs.bestInClass[1].src, x: 62.2, y: 50.5, popupRight: true },
  { model: 'LW-WL-456', place: 'OUTDOOR COVERED', image: vkAssets.productPhotographs.bestInClass[2].src, x: 69.2, y: 50.5 },
  { model: 'LW-BL-410', place: 'OUTDOOR', image: vkAssets.productPhotographs.bestInClass[3].src, x: 49.0, y: 66.8 },
  { model: 'LW-WW-475', place: 'WALL WASHER', image: vkAssets.productPhotographs.bestInClass[4].src, x: 80.5, y: 43.2 },
]

export default function ArchitecturalShowcase() {
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const { addItem, items } = useQuoteCart()
  const sectionRef = useRef(null)

  useEffect(() => {
    if (selected === null) return undefined
    const closeOutside = (event) => { if (!sectionRef.current?.contains(event.target)) setSelected(null) }
    const closeEscape = (event) => { if (event.key === 'Escape') setSelected(null) }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeEscape)
    }
  }, [selected])

  // Hovering or focusing a plus previews its card; clicking pins it open.
  const activeIndex = hovered !== null ? hovered : selected

  return <section ref={sectionRef} id="architecture" className="vk-architecture" aria-labelledby="vk-architecture-title">
    <Reveal className="vk-architecture-heading">
      <h2 id="vk-architecture-title">ARCHITECTURAL LIGHTING</h2>
      <div className="vk-architecture-tabs"><span>ARCHITECTURAL LIGHT</span><i>|</i><span>ARCHITECTURAL LED</span></div>
    </Reveal>
    <div className="vk-house-wrap">
      <img className="vk-house" src={vkAssets.architecturalShowcase.exterior} alt={vkAssets.architecturalShowcase.exteriorAlt} loading="lazy" width="1800" height="900" />
      {products.map((product, index) => {
        const isOpen = activeIndex === index
        const classes = ['vk-hotspot']
        if (isOpen) classes.push('is-active')
        if (product.popupRight) classes.push('has-right-popup')
        if (product.popupLeft) classes.push('has-left-popup')
        if (product.y < 35) classes.push('has-lower-popup')
        return <button
          key={product.model}
          type="button"
          className={classes.join(' ')}
          style={{ left: `${product.x}%`, top: `${product.y}%` }}
          aria-label={`${product.model}, ${product.place}`}
          aria-expanded={isOpen}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(index)}
          onBlur={() => setHovered(null)}
          onClick={() => { setHovered(null); setSelected(selected === index ? null : index) }}
        >
          <span className="vk-hotspot-pulse" aria-hidden="true" />
          <span className="vk-hotspot-inner" aria-hidden="true">+</span>
          {isOpen && <span className="vk-hotspot-card" role="status">
            <img src={product.image} alt={`${product.model} ${product.place}`} />
            <b>{product.model}</b>
            <small>{product.place}</small>
          </span>}
        </button>
      })}
    </div>
    <div className="vk-architecture-list">
      {products.map((product, index) => <div className="vk-architecture-list-item" key={product.model}>
        <button type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)}>
          <b>{product.model}</b><span>{product.place}</span>
        </button>
        <button
          className="vk-architecture-quote"
          type="button"
          onClick={() => addItem({ id: `arch-${product.model}`, name: product.model, image: product.image, category: product.place, variant: 'Architectural lighting' })}
        >
          {items.some((item) => item.id === `arch-${product.model}`) ? 'IN QUOTE' : 'ADD TO QUOTE'}
        </button>
      </div>)}
    </div>
  </section>
}
