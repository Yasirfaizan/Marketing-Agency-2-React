import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Briefcase, ArrowRight } from 'lucide-react'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="backdrop-blur-md bg-white/60 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 p-1">
              <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-md">
                <Briefcase className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500" />
                <span className="font-semibold tracking-tight">AstraMark</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-1 ml-4">
              <NavLinkItem to="/">Home</NavLinkItem>
              <NavLinkItem to="/services">Services</NavLinkItem>
              <NavLinkItem to="/portfolio">Portfolio</NavLinkItem>
              <NavLinkItem to="/contact">Contact</NavLinkItem>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <NavLink 
                to="/contact" 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2 rounded-lg shadow-lg hover:scale-[1.01] transition-transform"
              >
                Get Started
                <ArrowRight size={16} />
              </NavLink>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              aria-label="Menu"
              onClick={() => setOpen(v => !v)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="md:hidden py-4">
            <div className="flex flex-col gap-3">
              <NavLinkItem to="/">Home</NavLinkItem>
              <NavLinkItem to="/services">Services</NavLinkItem>
              <NavLinkItem to="/portfolio">Portfolio</NavLinkItem>
              <NavLinkItem to="/contact">Contact</NavLinkItem>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

function NavLinkItem({ to, children }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `px-3 py-2 rounded-md font-medium hover:text-purple-600 transition-colors ${isActive ? 'text-purple-600' : 'text-slate-700'}`
      }
    >
      {children}
    </NavLink>
  )
}

export default Navbar
