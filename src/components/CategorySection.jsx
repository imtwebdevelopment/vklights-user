import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { vkAssets } from '../assets/vkAssets.js'
import '../styles/category-section.css'

const categories = [
  { name: 'COB LIGHT', slug: 'cob-lights', glyph: 'cob', children: vkAssets.categories.cobLight },
  { name: 'GENERAL LIGHTS', slug: 'general-lights', glyph: 'general', children: vkAssets.categories.generalLights },
  { name: 'HANGING LIGHTS', slug: 'hanging-lights', glyph: 'hanging', children: vkAssets.categories.hangingLights },
  { name: 'OUTDOOR LIGHTS', slug: 'outdoor-lights', glyph: 'outdoor', children: vkAssets.categories.outdoorLights },
  { name: 'PREMIUM MIRROR LIGHTS', slug: 'premium-mirror-lights', glyph: 'mirror', children: vkAssets.categories.premiumMirrorLights },
  { name: 'PROFILES', slug: 'profiles', glyph: 'profile', children: vkAssets.categories.profiles },
  { name: 'STRIP LIGHTS & ACCESSORIES', slug: 'strip-lights-accessories', glyph: 'strip', children: vkAssets.categories.stripLightsAndAccessories },
  { name: 'SURFACE LIGHTS', slug: 'surface-lights', glyph: 'surface', children: vkAssets.categories.surfaceLights },
  { name: 'TRACK LIGHTS', slug: 'track-lights', glyph: 'track', children: vkAssets.categories.trackLights },
  { name: 'NXT SERIES', slug: 'nxt', glyph: 'nxt', children: vkAssets.categories.nxtSeries },
]

function CategoryGlyph({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return <svg className={`vk-category-icon vk-category-icon-${type}`} viewBox="0 0 140 140" aria-hidden="true" {...common}>
    {type === 'cob' && <><path d="M12 61h116M60 53h20v14H60z" /><path fill="currentColor" stroke="none" d="M64 37h12v16H64z" /><path strokeDasharray="2 2" d="M61 68 39 126m40-58 22 58" /></>}
    {type === 'general' && <><path d="M45 58h50v20H45zM52 53v5m8-10v10m10-13v13m10-10v10m8-5v5M37 68h8m50 0h8" /><path d="M52 84h36" /></>}
    {type === 'hanging' && <><path d="M12 61h116m-68 0v32m16-32v32" /><path fill="currentColor" stroke="none" d="M63 92h14l-4 25h-6z" /><path d="M70 117v5m-8 2 4-5m8 5-4-5" /></>}
    {type === 'outdoor' && <><path d="M14 112h112M67 57h7v55h-7z" /><path fill="currentColor" stroke="none" d="M59 52h23v7H59z" /><path d="M53 43h-7m46 0h8M59 35l-5-6m31 6 5-6m-18 9V27" /></>}
    {type === 'mirror' && <><path d="M101 23v94m-4-94h5m-5 94h5" /><path d="M97 70H72" /><path d="M65 61c-9-8-18-7-22 0-4 7 1 13 8 13h19" /><path d="m54 48-3-7m-9 14-7-3m5 20-6 3m29-27 4-6" /><path fill="currentColor" stroke="none" d="M56 62h19v9H56z" /></>}
    {type === 'profile' && <><path d="M12 72h116m-69-25h22v31H59zM64 52h12m-9 7h6m-6 8h6m-4 12-7 8m14-8 7 8" /></>}
    {type === 'strip' && <><path d="M42 72c0-20 18-30 33-23 16 8 16 31 3 41-13 9-31 3-32-11-1-10 8-17 16-14 7 3 8 13 2 17-5 3-11 0-11-5 0-4 5-6 7-3 2 2 0 4-2 4" /><path d="M80 78c9 16 19 21 36 18" /><path d="M111 91l8 5-9 4" /></>}
    {type === 'surface' && <><path d="M12 63h116M56 63h28v7H56z" /><path strokeDasharray="2 2" d="m59 71-17 54m36-54 18 54" /><path d="M66 56v7m8-7v7" /></>}
    {type === 'track' && <><path d="M12 61h116m-31-6h23v5" /><path fill="currentColor" stroke="none" d="m82 62 16 1-3 12-14-1z" /><path strokeDasharray="2 2" d="m88 76-27 48m32-48-15 43" /></>}
    {type === 'nxt' && <><text x="70" y="29" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontFamily="Raleway, sans-serif">Premium</text><path d="M37 43v54l30-27-30-27m66 0v54L73 70l30-27m-50 0 44 54m-44 0 44-54" strokeWidth="3"/><text x="70" y="112" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontFamily="Raleway, sans-serif">Series</text></>}
  </svg>
}

function CategoryTile({ category, active, onEnter, onLeave, onToggle }) {
  return <article
    className={`vk-category-item${active ? ' is-active' : ''}`}
    onPointerEnter={onEnter}
    onPointerLeave={onLeave}
  >
    <button
      className="vk-category-trigger"
      type="button"
      aria-label={`${category.name}${active ? ', expanded' : ', show subcategories'}`}
      aria-expanded={active}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) onEnter(event)
      }}
      onClick={onToggle}
    >
      <CategoryGlyph type={category.glyph} />
      <span className="vk-category-trigger-label">{category.name}</span>
    </button>
    {active && <div className="vk-category-detail">
      <a className="vk-category-detail-all" href={`/categories/${category.slug}`}>
        VIEW CATEGORY <ArrowUpRight size={12} aria-hidden="true" />
      </a>
      <div className="vk-category-children">
        {category.children.map((child) => <a className="vk-category-child" href={`/categories/${child.slug}`} key={child.slug}>
          <img src={child.src} alt="" loading="lazy" />
          <span>{child.name}</span>
        </a>)}
      </div>
    </div>}
  </article>
}

export default function CategorySection() {
  const [activeSlug, setActiveSlug] = useState(null)
  const rows = [categories.slice(0, 5), categories.slice(5)]

  return <section id="categories" className="vk-categories" aria-label="Lighting categories">
    <div
      className="vk-category-grid"
      aria-label="Explore lighting categories"
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch') setActiveSlug(null)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveSlug(null)
      }}
    >
      {rows.map((row, rowIndex) => <div className="vk-category-row" key={`category-row-${rowIndex}`}>
        {row.map((category) => <CategoryTile
          key={category.slug}
          category={category}
          active={activeSlug === category.slug}
          onEnter={(event) => {
            if (event.pointerType !== 'touch') setActiveSlug(category.slug)
          }}
          onLeave={(event) => {
            if (event.pointerType !== 'touch') {
              setActiveSlug((current) => (current === category.slug ? null : current))
            }
          }}
          onToggle={(event) => {
            if (event.nativeEvent?.pointerType === 'mouse') {
              setActiveSlug(category.slug)
              return
            }
            setActiveSlug((current) => (current === category.slug ? null : category.slug))
          }}
        />)}
      </div>)}
    </div>
  </section>
}
