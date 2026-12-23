import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import AboutSection from '../components/AboutSection.jsx'
import CategorySection from '../components/CategorySection.jsx'
import SmartLighting from '../components/SmartLighting.jsx'
import FeaturedProducts from '../components/FeaturedProducts.jsx'
import ArchitecturalShowcase from '../components/ArchitecturalShowcase.jsx'
import PartnersMarquee from '../components/PartnersMarquee.jsx'
import NXTBanner from '../components/NXTBanner.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CertificationsStrip from '../components/CertificationsStrip.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return <>
    <Header />
    <main>
      <Hero />
      <AboutSection />
      <CategorySection />
      <SmartLighting />
      <ArchitecturalShowcase />
      <PartnersMarquee />
      <NXTBanner />
      <FeaturedProducts />
      <Testimonials />
      <CertificationsStrip />
    </main>
    <Footer />
  </>
}
