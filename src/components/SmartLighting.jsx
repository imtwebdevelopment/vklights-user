import { ArrowRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import Reveal from './Reveal.jsx'
import '../styles/smart-lighting.css'

const description = 'Explore lighting ideas for residential and architectural spaces. Browse the categories and reference catalogue while VK LIGHTS product information is being confirmed.'

export default function SmartLighting() {
  return <section id="smart-lighting" className="vk-smart" aria-labelledby="vk-smart-title">
    <img className="vk-smart-image" src={vkAssets.smartLighting} alt="" aria-hidden="true" loading="lazy" />
    <Reveal className="vk-smart-copy"><h2 id="vk-smart-title">EMBRACE THE FUTURE<br />WITH SMART LED<br />LIGHTING</h2><p>{description}</p><a href="/products">Experience The Brighter Side of Life <ArrowRight size={17} /></a></Reveal>
  </section>
}
