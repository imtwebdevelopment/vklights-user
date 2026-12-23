import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import '../styles/nxt-banner.css'

export default function NXTBanner() {
  return <section id="nxt-banner" className="vk-nxt-banner" aria-label="NXT Premium Architectural Lights">
    <Reveal className="vk-nxt-copy">
      <div className="vk-nxt-eyebrow"><span aria-hidden="true" />05 / VK LIGHTS presents</div>
      <h2>NXT Premium Architectural Lights</h2>
      <a className="vk-nxt-cta" href="/categories/nxt">Enter the NXT series <ArrowUpRight size={16} aria-hidden="true" /></a>
    </Reveal>
  </section>
}
