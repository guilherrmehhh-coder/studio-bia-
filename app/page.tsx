import HeroSection from './components/hero-section'
import AboutSection from './components/about-section'
import ServicesSection from './components/services-section'
import GallerySection from './components/gallery-section'
import LocationSection from './components/location-section'
import WhatsAppButton from './components/whatsapp-button'
import Header from './components/header'
import Footer from './components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GallerySection />
      <LocationSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
