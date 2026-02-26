import React from 'react'
import SectionHeader from '../components/SectionHeader'
import PortfolioCard from '../components/PortfolioCard'
import { portfolioItems } from '../data/portfolio'

function Portfolio() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 py-16">
      <SectionHeader title="Portfolio" subtitle="Selected work that speaks for itself" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioItems.map(p => (
          <PortfolioCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  )
}

export default Portfolio
