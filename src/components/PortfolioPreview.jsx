import React from 'react'
import { NavLink } from 'react-router-dom'
import { portfolioItems } from '../data/portfolio'

function PortfolioPreview() {
  return (
    <div className="mt-6 bg-white rounded-2xl p-4 shadow">
      <h3 className="font-semibold">Recent Work</h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {portfolioItems.slice(0, 4).map(p => (
          <img 
            key={p.title} 
            src={p.image} 
            alt={p.title} 
            className="w-full h-28 object-cover rounded-md shadow-sm" 
          />
        ))}
      </div>
      <div className="mt-3 text-right">
        <NavLink to="/portfolio" className="text-purple-600 font-semibold">
          Explore portfolio →
        </NavLink>
      </div>
    </div>
  )
}

export default PortfolioPreview
