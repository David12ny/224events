import { SiteNavigation } from "@/components/site-navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { BookingSection } from "@/components/booking-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteNavigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <BookingSection />
      <ContactSection />
      <SiteFooter />
      <WhatsAppButton />
    </main>
  )
}
