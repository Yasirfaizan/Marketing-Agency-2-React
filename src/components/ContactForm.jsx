import React, { useState } from 'react'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', text: 'Please fill all fields.' })
      return
    }
    // Simulate success
    setStatus({ type: 'success', text: 'Thanks! We received your message — we will be in touch within 24 hours.' })
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Full name</label>
        <input 
          name="name" 
          value={form.name} 
          onChange={update} 
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring focus:ring-purple-200 p-3" 
          placeholder="Your full name" 
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input 
          name="email" 
          value={form.email} 
          onChange={update} 
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring focus:ring-purple-200 p-3" 
          placeholder="you@company.com" 
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Message</label>
        <textarea 
          name="message" 
          value={form.message} 
          onChange={update} 
          rows={5} 
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring focus:ring-purple-200 p-3" 
          placeholder="Tell us about your project..."
        />
      </div>

      <div className="flex items-center gap-3">
        <button 
          type="submit" 
          className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          Send message
        </button>
        {status && (
          <div className={`text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
            {status.text}
          </div>
        )}
      </div>
    </form>
  )
}

export default ContactForm
