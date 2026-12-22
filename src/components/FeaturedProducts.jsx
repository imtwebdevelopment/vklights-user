import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import '../styles/featured-products.css'

export default function FeaturedProducts() {
  return <section id="featured" className="vk-featured" aria-label="Featured lighting">
    <div className="vk-featured-image"><div className="vk-featured-missing" role="status"><span>FEATURED PRODUCTS</span><small>VK LIGHTS PRODUCT INFORMATION PENDING</small></div></div>
    <Reveal className="vk-featured-copy"><h2>Featured Collections</h2><h3>Lighting catalogue</h3><p>VK LIGHTS product information will appear here after inventory and specifications are confirmed.</p><a href="/products">Browse reference catalogue <ArrowRight size={16} /></a></Reveal>
  </section>
}
