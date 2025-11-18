import { Navigation } from '../components/layout/navigation'
import { Footer } from '../components/layout/footer'
import { HeroSection } from '../components/sections/hero-section'
import { FeaturesSection } from '../components/sections/features-section'
import { PricingSection } from '../components/sections/pricing-section'
import { TestimonialsSection } from '../components/sections/testimonials-section'
import { ContactSection } from '../components/sections/contact-section'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}