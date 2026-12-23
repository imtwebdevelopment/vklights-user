import { MoveRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import Reveal from './Reveal.jsx'
import '../styles/about-section.css'

const aboutCopy = 'At VK LIGHTS, we strive to illuminate social, urban, work, and living spaces with perfect precision. Our mission is to seamlessly integrate lighting systems into the architectural context, enriching the natural elegance of each environment and revolutionizing our experience and engagement within these spaces.'

export default function AboutSection() {
  return <section className="vk-about" aria-label="About VK LIGHTS">
    <img className="vk-about-fixture" src={vkAssets.aboutLightingImage} alt="" aria-hidden="true" />
    <div className="vk-about-inner">
      <Reveal className="vk-about-copy"><p>{aboutCopy}</p><a href="/about">Know more about the company <MoveRight size={17} aria-hidden="true" /></a></Reveal>
    </div>
  </section>
}
