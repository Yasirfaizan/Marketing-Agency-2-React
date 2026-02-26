import React from 'react'
import { Briefcase } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gradient-to-r from-purple-600 to-pink-500 p-2 text-white">
            <Briefcase />
          </div>
          <div>
            <div className="font-semibold">AstraMark</div>
            <div className="text-xs text-slate-500">Premium marketing agency</div>
          </div>
        </div>

        <div className="text-sm text-slate-600">
          © {new Date().getFullYear()} AstraMark. Crafted with intention.
        </div>
      </div>
    </footer>
  )
}

export default Footer
