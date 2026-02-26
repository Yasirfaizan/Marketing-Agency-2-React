import React from 'react'
import Hero from '../components/Hero'
import ServicesPreview from '../components/ServicesPreview'
import Testimonials from '../components/Testimonials'
import PortfolioPreview from '../components/PortfolioPreview'
import ContactCard from '../components/ContactCard'

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
      <Hero />
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ServicesPreview />
          <Testimonials />
        </div>
        <div>
          <PortfolioPreview />
          <ContactCard />
        </div>
      </div>
    </div>
  )
}

export default Home
