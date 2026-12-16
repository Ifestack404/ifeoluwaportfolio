import { useState } from 'react'
import { profile } from '../data/site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' })
  const [status, setStatus] = useState(null) // null | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.company) return // honeypot: bots fill this, humans never see it
    setStatus('sending')
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 12000)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'cee63485-5154-4332-9c36-920c3410c3f4',
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New project inquiry from ${form.name} — IFE STACK portfolio`,
          from_name: 'IFE STACK Portfolio',
        }),
      })
      clearTimeout(timeout)
      const data = await response.json().catch(() => ({}))
      if (!response.ok || data.success !== true) throw new Error('send failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '', company: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact section">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__item">
              <span className="label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="contact__item">
              <span className="label">Phone / WhatsApp</span>
              <a href={profile.social.whatsapp} target="_blank" rel="noopener noreferrer">
                {profile.phone}
              </a>
            </div>
            <div className="contact__item">
              <span className="label">Status</span>
              <span className="status-pill">{profile.availability}</span>
            </div>

            <div className="contact__social">
              {profile.fiverrUrl && (
                <a href={profile.fiverrUrl} target="_blank" rel="noopener noreferrer">
                  Fiverr
                </a>
              )}
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              {profile.social.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer">
                X / Twitter
              </a>
              <a href={profile.social.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input
                type="text"
                name="name"
                required
                placeholder="John Smith"
                value={form.name}
                onChange={handleChange}
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                name="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
              />
            </label>
            <label>
              Project details
              <textarea
                name="message"
                required
                rows={5}
                placeholder="What kind of website do you need? Timeline, budget, examples you like..."
                value={form.message}
                onChange={handleChange}
              />
            </label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            />
            <button type="submit" className="btn btn--primary btn--full" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
            {status === 'success' && (
              <p className="form-note" role="status">
                Message sent ✅ I usually reply within 24 hours. Check your inbox for my reply.
              </p>
            )}
            {status === 'error' && (
              <p className="form-note" role="alert">
                Sending failed — tap{' '}
                <a
                  href={`${profile.social.whatsapp}?text=${encodeURIComponent(`Hi IFE STACK, I'm ${form.name}. ${form.message}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp me
                </a>{' '}
                instead, or email {profile.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
