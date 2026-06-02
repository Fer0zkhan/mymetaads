import { useState } from 'react'
import { motion } from 'framer-motion'
import { MagneticButton } from '../ui/MagneticButton'

const AD_SPEND_OPTIONS = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $15,000',
  '$15,000 - $50,000',
  '$50,000+',
]

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    adSpend: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClasses =
    'w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl px-4 py-3.5 text-sm text-primary placeholder-tertiary focus:outline-none focus:border-accent/50 focus:bg-[var(--input-focus-bg)] transition-all duration-300'

  return (
    <motion.div
      className="glass rounded-2xl p-8 md:p-12 max-w-2xl mx-auto glow"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
    >
      {submitted ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-primary mb-3">Thank You!</h3>
          <p className="text-secondary">We'll be in touch within 24 hours to schedule your strategy call.</p>
        </div>
      ) : (
        <>
          <h3 className="text-2xl font-bold text-primary mb-2">Let's Scale Your Meta Ads</h3>
          <p className="text-sm text-secondary mb-8">
            Fill out the form below and we'll reach out within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                required
                className={inputClasses}
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="text"
                name="business"
                placeholder="Business Name *"
                required
                className={inputClasses}
                value={formData.business}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                required
                className={inputClasses}
                value={formData.email}
                onChange={handleChange}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className={inputClasses}
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <select
              name="adSpend"
              className={`${inputClasses} appearance-none bg-[length:20px] bg-[right_12px_center] bg-no-repeat`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              }}
              value={formData.adSpend}
              onChange={handleChange}
            >
              <option value="" disabled>Monthly Ad Spend</option>
              {AD_SPEND_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-tertiary">{opt}</option>
              ))}
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your business and goals..."
              rows={4}
              className={`${inputClasses} resize-none`}
              value={formData.message}
              onChange={handleChange}
            />

            <MagneticButton type="submit" variant="primary" className="!w-full justify-center">
              Send Message
            </MagneticButton>
          </form>
        </>
      )}
    </motion.div>
  )
}
