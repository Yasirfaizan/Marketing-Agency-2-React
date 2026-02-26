import React from 'react'
import { NavLink } from 'react-router-dom'
import SectionHeader from './SectionHeader'
import ServiceCard from './ServiceCard'
import { services } from '../data/services'

function ServicesPreview() {
  return (
    <div className="mt-8 bg-white rounded-2xl p-6 shadow">
      <SectionHeader title="Services" subtitle="What we offer to ambitious brands" />
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {services.slice(0, 4).map(s => <ServiceCard key={s.title} {...s} />)}
      </div>
      <div className="mt-6 text-right">
        <NavLink to="/services" className="text-purple-600 font-semibold">
          See all services →
        </NavLink>
      </div>
    </div>
  )
}

export default ServicesPreview
