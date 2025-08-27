import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ProgramsSection } from "@/components/programs-section"
import { InnovationSection } from "@/components/innovation-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ProgramsSection />
      <InnovationSection />
      <CTASection />
      <Footer />
    </main>
  )
}
