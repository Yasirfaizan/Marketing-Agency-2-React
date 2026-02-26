import React from 'react'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

function Services() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 py-16">
      <SectionHeader title="Services" subtitle="Strategic services that scale brands" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {services.map(s => (
          <ServiceCard key={s.title} {...s} large />
        ))}
      </div>
    </div>
  )
}

export default Services
