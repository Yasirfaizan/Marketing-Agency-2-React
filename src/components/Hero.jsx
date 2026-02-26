import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Stat from './Stat'

function Hero() {
  const navigate = useNavigate()

  return (
    <section className="rounded-3xl overflow-hidden bg-gradient-to-r from-purple-700 to-pink-500 text-white shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
        <div className="p-10 md:p-16">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            We build brands people fall in love with.
          </h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">
            Premium marketing, bold creative, and measurable growth — handcrafted strategies that move the needle.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button 
              onClick={() => navigate('/contact')} 
              className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-5 py-3 rounded-lg shadow hover:scale-[1.01] transition-transform"
            >
              Work With Us
              <ArrowRight size={16} />
            </button>
            <button 
              onClick={() => navigate('/portfolio')} 
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
            >
              View Work
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <Stat label="Avg. Revenue Growth" value="+42%" />
            <Stat label="Avg. Conversion" value="4.8x" />
            <Stat label="Client Retention" value="93%" />
          </div>
        </div>

        <div className="p-6 md:p-12">
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
            <img 
              src="https://images.unsplash.com/photo-1508385082359-f1f6a0f65db1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd" 
              alt="creative team" 
              className="w-full rounded-xl shadow-lg" 
            />
            <div className="mt-4 text-sm text-white/90">
              Creative strategy session in progress — ideation, storytelling, design.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
