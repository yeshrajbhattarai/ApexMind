import { useState } from 'react'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import Select from '../ui/Select'
import Button from '../ui/Button'

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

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
      <div className="rounded-xl border border-border-strong bg-white/5 p-8 text-center">
        <p className="text-white font-semibold text-lg mb-1">Got it — thanks!</p>
        <p className="text-white/60 text-sm">I'll get back to you within a day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border-strong bg-white/5 p-6 md:p-8 text-left space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <Input
          id="contact-name"
          label="Your name"
          type="text"
          name="name"
          required
          placeholder="Your name"
          value={formData.name}
          onChange={handleChange}
        />
        <Input
          id="contact-email"
          label="Your email"
          type="email"
          name="email"
          required
          placeholder="Your email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <Input
        id="contact-phone"
        label="Phone number (optional)"
        type="tel"
        name="phone"
        placeholder="Phone number (optional)"
        value={formData.phone}
        onChange={handleChange}
      />

      <Select id="contact-project-type" label="What kind of project?" name="project_type" value={formData.project_type} onChange={handleChange}>
        <option value="">What kind of project?</option>
        <option value="Booking system">Booking / business management system</option>
        <option value="Website">Website for my business</option>
        <option value="Web app">Full web application</option>
        <option value="Other">Something else</option>
      </Select>

      <Textarea
        id="contact-message"
        label="Tell me about your project"
        name="message"
        required
        rows="4"
        placeholder="Tell me a bit about what you're trying to build..."
        value={formData.message}
        onChange={handleChange}
      />

      <Button as="button" type="submit" variant="primary" magnetic={false} disabled={status === 'sending'} className="w-full disabled:opacity-60">
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </Button>

      {status === 'error' && (
        <p className="text-red-300 text-sm text-center">Something went wrong — try emailing me directly instead.</p>
      )}
    </form>
  )
}

export default ContactForm
