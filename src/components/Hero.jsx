import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import '../styles/hero.css'

// Hero banner URLs were matched to their slide titles on the public reference homepage.
const slides = [
  { title: 'SPOT ON', subtitle: <>Premium<br />Architectural Lights</>, image: vkAssets.heroBanners.spotOn },
  { title: 'IBRO', subtitle: <>Small in Size,<br />Grand in Illumination!</>, image: vkAssets.heroBanners.ibro },
  { title: 'SCAPELIGHT', subtitle: <>Premium Lights For<br />Your Landscape</>, image: vkAssets.heroBanners.scapeLight },
  { title: 'ORCHID', subtitle: <>Most Versatile<br />COB Wall Washer</>, image: vkAssets.heroBanners.orchid },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)
  const move = (delta) => setActive((index) => (index + delta + slides.length) % slides.length)

  useEffect(() => {
    if (paused) return undefined
    // Restart the single pending timer after a manual slide change.
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), 6000)
    return () => window.clearTimeout(timer)
  }, [active, paused])

  const slide = slides[active]
  return <section className="vk-hero" aria-roledescription="carousel" aria-label="VK LIGHTS featured series" onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onKeyDown={(event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1) }} onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX }} onTouchEnd={(event) => { if (touchStart.current === null) return; const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1); touchStart.current = null }}>
    <div className="vk-hero-image" style={slide.image ? { backgroundImage: `url(${slide.image})` } : undefined} key={`image-${active}`} aria-hidden="true" />
    <div className="vk-hero-shade" aria-hidden="true" />
    <div className="vk-hero-copy" key={`copy-${active}`} role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${slides.length}: ${slide.title}`} aria-live="polite"><span className="vk-hero-kicker"><i aria-hidden="true" />VK LIGHTS architectural lighting</span><h1>{slide.title}</h1><p>{slide.subtitle}</p><a className="vk-hero-cta" href="/categories">Discover the collection <ArrowUpRight size={16} aria-hidden="true" /></a></div>
    <button className="vk-hero-arrow vk-hero-prev" type="button" aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft size={20} strokeWidth={1.6} aria-hidden="true" /></button>
    <button className="vk-hero-arrow vk-hero-next" type="button" aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={20} strokeWidth={1.6} aria-hidden="true" /></button>
    <div className="vk-hero-drag" aria-hidden="true"><span>Drag left or right</span><ArrowDown size={15} aria-hidden="true" /></div>
  </section>
}
