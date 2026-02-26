import React from 'react'

function ServiceCard({ icon: Icon, title, desc, large }) {
  return (
    <div className={`rounded-xl p-5 border ${large ? 'shadow-lg' : 'shadow-sm'} bg-white`}> 
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50">
          <Icon className="text-purple-600" />
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm mt-1 text-slate-600">{desc}</p>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard
