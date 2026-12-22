import Reveal from './Reveal.jsx'
import '../styles/partners.css'

const partners = [
  { name: 'Nokia', src: '/images/partners/nokia.png' },
  { name: 'Dell EMC', src: '/images/partners/dell-emc.png' },
  { name: 'Dalmia Bharat Cement', src: '/images/partners/dalmia.png' },
  { name: 'Ambuja Cement', src: '/images/partners/ambuja.png' },
  { name: 'Britannia', src: '/images/partners/britannia.png' },
  { name: 'Hindustan Unilever', src: '/images/partners/hindustan-unilever.png' },
  { name: 'Eicher', src: '/images/partners/eicher.png' },
  { name: 'Maersk', src: '/images/partners/maersk.png' },
  { name: 'Thermax', src: '/images/partners/thermax.png' },
  { name: 'Zydus', src: '/images/partners/zydus.png' },
  { name: 'Accenture', src: '/images/partners/accenture.png' },
  { name: 'Cisco', src: '/images/partners/cisco.png' },
  { name: 'HSBC', src: '/images/partners/hsbc.png' },
  { name: 'Hyundai', src: '/images/partners/hyundai.png' },
  { name: 'Kia', src: '/images/partners/kia.png' },
]

export default function PartnersMarquee() {
  return <section id="partners" className="vk-partners" aria-labelledby="vk-partners-title">
    <div className="vk-partners-inner">
      <Reveal className="vk-partners-copy">
        <h2 id="vk-partners-title">Brighter<br />{' '}Together</h2>
        <p>The partnerships that shine the best!</p>
        <a className="vk-partners-all" href="/about" aria-label="View all VK LIGHTS partnerships">View All</a>
      </Reveal>
      <div className="vk-partners-marquee" role="group" aria-label="Partner organisations">
        <div className="vk-partners-track">
          {[0, 1].map((copy) => <div className="vk-partners-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {partners.map((partner) => <div className="vk-partners-logo" key={partner.name}>
              <img src={partner.src} alt={copy === 0 ? partner.name : ''} loading="lazy" draggable="false" />
            </div>)}
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
