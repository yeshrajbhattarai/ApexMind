import { useState } from 'react'

const WEB3FORMS_ACCESS_KEY = '765fa634-68f7-4b3e-baf5-04d679c355ec'

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', project_type: '', message: '' })

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New project enquiry — ApexMind Technologies',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          project_type: formData.project_type,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', project_type: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-white/20 bg-white/5 p-8 text-center">
        <p className="text-white font-semibold text-lg mb-1">Got it — thanks!</p>
        <p className="text-white/60 text-sm">I'll get back to you within a day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/20 bg-white/5 p-6 md:p-8 text-left space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          required
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-accent transition-colors"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="Your email"
          value={formData.email}
          onChange={handleChange}
          className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <input
        type="tel"
        name="phone"
        placeholder="Phone number (optional)"
        value={formData.phone}
        onChange={handleChange}
        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-accent transition-colors"
      />

      <select
        name="project_type"
        value={formData.project_type}
        onChange={handleChange}
        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-accent transition-colors"
      >
        <option value="" className="text-ink">What kind of project?</option>
        <option value="Booking system" className="text-ink">Booking / business management system</option>
        <option value="Website" className="text-ink">Website for my business</option>
        <option value="Web app" className="text-ink">Full web application</option>
        <option value="Other" className="text-ink">Something else</option>
      </select>

      <textarea
        name="message"
        required
        rows="4"
        placeholder="Tell me a bit about what you're trying to build..."
        value={formData.message}
        onChange={handleChange}
        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
      />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-accent text-white font-medium px-6 py-3 rounded-lg shadow-lg shadow-accent/30 hover:bg-accent-2 transition-all disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>

      {status === 'error' && (
        <p className="text-red-300 text-sm text-center">Something went wrong — try emailing me directly instead.</p>
      )}
    </form>
  )
}

export default ContactForm