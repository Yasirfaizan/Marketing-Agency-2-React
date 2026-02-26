import React from 'react'
import SectionHeader from '../components/SectionHeader'
import ContactForm from '../components/ContactForm'

function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-8 py-16">
      <SectionHeader title="Contact Us" subtitle="Let's start something extraordinary" />
      <div className="bg-white rounded-2xl p-8 mt-8 shadow">
        <ContactForm />
      </div>
    </div>
  )
}

export default Contact
