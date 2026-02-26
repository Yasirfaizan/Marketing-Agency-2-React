import React from 'react'
import SectionHeader from './SectionHeader'
import { testimonials } from '../data/testimonials'

function Testimonials() {
  return (
    <div className="mt-8 bg-white rounded-2xl p-6 shadow">
      <SectionHeader title="Testimonials" subtitle="What clients say about working with us" />
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {testimonials.map(t => (
          <div key={t.name} className="p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center font-semibold">
                {t.name.split(' ')[0][0]}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
            <p className="mt-3 text-slate-700">"{t.quote}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials
