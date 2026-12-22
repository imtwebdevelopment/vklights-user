import { useEffect, useRef, useState } from 'react'
import { vkAssets } from '../assets/vkAssets.js'
import { useQuoteCart } from '../context/QuoteCartContext.jsx'
import Reveal from './Reveal.jsx'
import '../styles/architectural-showcase.css'

// x / y are percentages of the showcase image, placed on the lit fixtures
// of the dusk exterior photograph (interior glazing, wall sconces, path lights).
const products = [
  { model: 'LW-SL-622', place: 'WASHROOMS', image: vkAssets.productPhotographs.bestInClass[0].src, x: 24.4, y: 48.3 },
  { model: 'LW-SL-618', place: 'BEDROOM, LIVING AREA, DINING', image: vkAssets.productPhotographs.bestInClass[1].src, x: 50.8, y: 28.8, popupRight: true },
  { model: 'LW-WL-456', place: 'OUTDOOR COVERED', image: vkAssets.productPhotographs.bestInClass[2].src, x: 55.6, y: 65.8 },
  { model: 'LW-BL-410', place: 'OUTDOOR', image: vkAssets.productPhotographs.bestInClass[3].src, x: 34.2, y: 68.3, popupLeft: false },
  { model: 'LW-WW-475', place: 'WALL WASHER', image: vkAssets.productPhotographs.bestInClass[4].src, x: 43.2, y: 41.8 },
]

export default function ArchitecturalShowcase() {
  const [selected, setSelected] = useState(null)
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
  return <section ref={sectionRef} id="architecture" className="vk-architecture" aria-labelledby="vk-architecture-title"><Reveal className="vk-architecture-heading"><h2 id="vk-architecture-title">ARCHITECTURAL LIGHTING REFERENCE</h2><div className="vk-architecture-tabs"><span>ARCHITECTURAL LIGHT</span><i>|</i><span>ARCHITECTURAL LED</span></div><small className="vk-reference-note">Reference exterior imagery and models are for visualisation; displayed models are not confirmed VK LIGHTS inventory.</small></Reveal><div className="vk-house-wrap"><img className="vk-house" src={vkAssets.architecturalShowcase.exterior} alt={vkAssets.architecturalShowcase.exteriorAlt} loading="lazy" width="1800" height="900" />{products.map((product, index) => <button key={product.model} type="button" className={`vk-hotspot${selected === index ? ' is-active' : ''}${product.popupRight ? ' has-right-popup' : ''}${product.y < 35 ? ' has-lower-popup' : ''}`} style={{ left: `${product.x}%`, top: `${product.y}%` }} aria-label={`${product.model}, ${product.place}`} aria-expanded={selected === index} onClick={() => setSelected(selected === index ? null : index)}><span className="vk-hotspot-pulse" aria-hidden="true" /><span className="vk-hotspot-inner" aria-hidden="true">+</span>{selected === index && <span className="vk-hotspot-card" role="status"><img src={product.image} alt={`${product.model} reference`} /><b>{product.model}</b><small>{product.place}</small></span>}</button>)}</div><div className="vk-architecture-list">{products.map((product, index) => <div className="vk-architecture-list-item" key={product.model}><button type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)}><b>{product.model}</b><span>{product.place}</span></button><button className="vk-architecture-quote" type="button" onClick={() => addItem({ id: `reference-${product.model}`, name: product.model, image: product.image, category: product.place, variant: 'Architectural reference' })}>{items.some((item) => item.id === `reference-${product.model}`) ? 'IN QUOTE' : 'ADD TO QUOTE'}</button></div>)}</div></section>
}
