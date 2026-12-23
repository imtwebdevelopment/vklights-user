import { MoveRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import Reveal from './Reveal.jsx'
import '../styles/smart-lighting.css'

const description = 'Technology that is constantly evolving, VK LIGHTS brings you Premium Architectural Lighting systems. Driven by the idea of creative uniqueness and cutting-edge technological innovation, VK LIGHTS products are the epitome of trendiness—offering a wide range of lighting solutions for individual and large-scale architectural projects.'

export default function SmartLighting() {
  return <section id="smart-lighting" className="vk-smart" aria-labelledby="vk-smart-title">
    <img className="vk-smart-image" src={vkAssets.smartLighting} alt="Hand holding mini architectural downlight" loading="lazy" />
    <div className="vk-smart-veil" aria-hidden="true" />
    <div className="vk-smart-inner">
      <Reveal className="vk-smart-copy">
        <div className="vk-smart-eyebrow"><span aria-hidden="true" />03 / Intelligence in the atmosphere</div>
        <h2 id="vk-smart-title">EMBRACE THE FUTURE<br />WITH SMART LED LIGHTING</h2>
        <p>{description}</p>
        <a href="/products">Experience The Brighter Side of Life <MoveRight size={18} aria-hidden="true" /></a>
      </Reveal>
    </div>
  </section>
}
