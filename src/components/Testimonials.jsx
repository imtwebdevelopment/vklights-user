import { Star } from 'lucide-react'
import Reveal from './Reveal.jsx'
import '../styles/testimonials.css'

const testimonials = [
  {
    quote: 'We used the NXT linear profiles across a 40-key boutique hotel in Jaipur. The wall-wash is beautifully even, and the warm dimming makes every corridor feel calm after sunset. The VK Lights team worked alongside ours from mock-up to handover.',
    name: 'Ananya Mehra',
    initials: 'AM',
    accent: '#9b6721',
    role: 'Principal Architect',
    company: 'Studio Aravalli · Jaipur',
    tag: 'Hospitality · 300+ fixtures',
  },
  {
    quote: 'What impressed us most was the consistency — 300-plus downlights across three floors and not a single visible colour variation. Deliveries arrived on schedule and the on-site support was genuinely hands-on.',
    name: 'Rohan Kulkarni',
    initials: 'RK',
    accent: '#3343a4',
    role: 'Director',
    company: 'Kulkarni & Associates · Pune',
    tag: 'Workspace · 34,000 sq ft',
  },
  {
    quote: 'The architectural sconces gave our villa façade exactly the depth we were sketching. Clean detailing, durable finishes and a team that actually listens to a lighting designer’s brief.',
    name: 'Sana Qureshi',
    initials: 'SQ',
    accent: '#2f6b5f',
    role: 'Lighting Designer',
    company: 'Meridian Design Collective · Bengaluru',
    tag: 'Residential façade · 60+ fixtures',
  },
]

function Stars({ label }) {
  return <span className="vk-testimonial-stars" role="img" aria-label={label}>
    {[0, 1, 2, 3, 4].map((index) => <Star key={index} size={15} strokeWidth={0} fill="currentColor" aria-hidden="true" />)}
  </span>
}

export default function Testimonials() {
  return <section id="testimonials" className="vk-testimonials" aria-labelledby="vk-testimonials-title">
    <div className="vk-testimonials-inner">
      <Reveal className="vk-testimonials-head">
        <span className="vk-testimonials-eyebrow">Client stories</span>
        <h2 id="vk-testimonials-title">Trusted by the people<br />{' '}who light up India</h2>
        <p>From boutique hotels to family homes, our clients share what it is like to design and build with VK Lights.</p>
        <div className="vk-testimonials-rating" aria-label="Rated 4.9 out of 5 by our clients">
          <Stars label="5 out of 5 stars" />
          <b>4.9 / 5</b>
          <span>average rating · 180+ projects delivered</span>
        </div>
      </Reveal>

      <div className="vk-testimonials-grid">
        {testimonials.map((testimonial, index) => <Reveal key={testimonial.name} delay={index * 110}>
          <figure className="vk-testimonial-card">
            <div className="vk-testimonial-top">
              <Stars label="5 out of 5 stars" />
              <span className="vk-testimonial-tag">{testimonial.tag}</span>
            </div>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <span className="vk-testimonial-avatar" style={{ background: testimonial.accent }} aria-hidden="true">{testimonial.initials}</span>
              <span className="vk-testimonial-person">
                <b>{testimonial.name}</b>
                <small>{testimonial.role}</small>
                <span>{testimonial.company}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>)}
      </div>
    </div>
  </section>
}
