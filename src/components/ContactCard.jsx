import React from 'react'
import { NavLink } from 'react-router-dom'

function ContactCard() {
  return (
    <div className="mt-6 bg-white rounded-2xl p-6 shadow">
      <h3 className="font-semibold">Start a project</h3>
      <p className="text-sm mt-2 text-slate-600">
        Tell us about your goals and we'll propose a plan.
      </p>
      <div className="mt-4">
        <NavLink to="/contact" className="inline-flex items-center gap-2 font-semibold text-purple-600">
          Contact sales →
        </NavLink>
      </div>
    </div>
  )
}

export default ContactCard
