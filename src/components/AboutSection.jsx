import { ArrowRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import Reveal from './Reveal.jsx'
import '../styles/about-section.css'

const aboutCopy = 'Lighting shapes the way we experience social, urban, work, and living spaces. Thoughtful architectural illumination can complement a space’s character and bring clarity to everyday environments.'

export default function AboutSection() {
  return <section className="vk-about" aria-label="About VK LIGHTS">
    <img className="vk-about-fixture" src={vkAssets.aboutLightingImage} alt="" aria-hidden="true" />
    <Reveal className="vk-about-copy"><p>{aboutCopy}</p><a href="/about">Know more about the company <ArrowRight size={16} /></a></Reveal>
  </section>
}
