import React from 'react'

function PortfolioCard({ title, image, tag }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow hover:scale-[1.01] transition-transform">
      <img src={image} alt={title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <div className="text-xs uppercase text-slate-500">{tag}</div>
        <h4 className="font-semibold mt-2">{title}</h4>
        <p className="text-sm mt-2 text-slate-600">
          Short case snippet — results driven creative and measurable KPIs achieved.
        </p>
      </div>
    </div>
  )
}

export default PortfolioCard
