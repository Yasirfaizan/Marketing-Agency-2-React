import React from 'react'

function Stat({ label, value }) {
  return (
    <div className="bg-white/10 p-3 rounded-lg text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs opacity-90">{label}</div>
    </div>
  )
}

export default Stat
