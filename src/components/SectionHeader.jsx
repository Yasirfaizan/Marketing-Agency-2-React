import React from 'react'

function SectionHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-3xl font-extrabold">{title}</h2>
      <p className="mt-2 text-slate-600">{subtitle}</p>
    </div>
  )
}

export default SectionHeader
