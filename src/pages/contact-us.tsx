import Head from 'next/head'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Send } from 'lucide-react'

import { useState } from 'react'

export default function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'complaint',
          fullName: formData.fullName,
          email: formData.email,
          message: formData.message
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to submit')

      setStatus('success')
      setFormData({ fullName: '', email: '', message: '' })
    } catch (error) {
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again.')
    }
  }
  return (
    <>
      <Head>
        <title>Contact Us | Zapach International</title>
      </Head>

      <section className="min-h-[40vh] bg-[var(--primary)] flex flex-col justify-center items-center text-center text-white px-5">
        <h1 className="font-['Playfair_Display'] text-5xl mb-4">Get In Touch</h1>
        <p className="max-w-xl opacity-90">We are here to assist you with any inquiries or bulk requirements.</p>
      </section>

      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px]">
          {/* Contact Details */}
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-8 text-[var(--primary)]">Contact Information</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-[var(--light)] text-[var(--primary)] rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Facility</h4>
                  <p className="text-gray-600">Gate No. 2, 21/A, GIDC Village Budasan, Ta. Kadi, Mahesana, Gujarat, India</p>
                </div>
              </div>
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-[var(--light)] text-[var(--primary)] rounded-full flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-gray-600">+91 9978264123<br />+91 9925013037</p>
                </div>
              </div>
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-[var(--light)] text-[var(--primary)] rounded-full flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <p className="text-gray-600">zapachinternational@yahoo.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[var(--light)] p-10 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-['Playfair_Display'] text-2xl mb-8">Send a Message</h3>
            {status === 'success' ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-600 mb-6">We'll get back to you shortly.</p>
                <button onClick={() => setStatus('idle')} className="text-emerald-600 font-semibold hover:underline">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full p-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[var(--secondary)] resize-none"
                ></textarea>

                {status === 'error' && (
                  <p className="text-red-500 text-sm">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="cta-button w-full shadow-lg shadow-[var(--secondary)]/20 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="section-padding bg-white">
        <div className="section-title">
          <h2>Find Us on Map</h2>
        </div>
        <div className="rounded-2xl overflow-hidden header-shadow">
          <iframe
            title="Zapach International Location"
            src="https://maps.google.com/maps?q=Zapach%20International%20Kadi&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="500"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}
