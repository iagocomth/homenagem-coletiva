import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import HowItWorks from '@/components/landing/HowItWorks'
import WhatYouGet from '@/components/landing/WhatYouGet'
import Plans from '@/components/landing/Plans'
import UseCases from '@/components/landing/UseCases'
import FAQ from '@/components/landing/FAQ'
import FinalCTA from '@/components/landing/FinalCTA'
import Footer from '@/components/landing/Footer'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <WhatYouGet />
      <Plans />
      <UseCases />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
