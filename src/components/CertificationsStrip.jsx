import '../styles/certifications.css'

const certifications = [
  { title: 'International Design Standards', text: 'Bring international flair to your office', icon: '/images/certifications/international-design-standards.webp' },
  { title: 'ISO certified', text: 'ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018', icon: '/images/certifications/iso-certified.webp' },
  { title: 'Advance Technology', text: 'Lighting powered by IoT', icon: '/images/certifications/advanced-technology.webp' },
]

// Three repeats per group keep the half-track wider than large desktop viewports
// so the -50% translation loops seamlessly.
const group = [...certifications, ...certifications, ...certifications]

export default function CertificationsStrip() {
  return <section className="vk-certs" aria-label="Certifications and technology">
    <div className="vk-certs-viewport">
      <div className="vk-certs-track">
        {[0, 1].map((copy) => <div className="vk-certs-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
          {group.map((item, index) => <div className="vk-certs-item" key={`${item.title}-${index}`}>
            <span className="vk-certs-icon"><img src={item.icon} alt="" loading="lazy" draggable="false" /></span>
            <b>{item.title}</b>
            <small>{item.text}</small>
          </div>)}
        </div>)}
      </div>
    </div>
  </section>
}
