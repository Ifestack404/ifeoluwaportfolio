import { useState } from 'react'
import { Link } from 'react-router-dom'

const stripItems = [
  'Business Websites',
  'Landing Pages',
  'AI Chatbots',
  'E-commerce Stores',
  'Booking Systems',
  'SaaS Dashboards',
  'Payments — Paystack & Korapay',
  'AI Automation',
]

export function ServicesStrip() {
  return (
    <div className="services-strip" aria-label="Services">
      <div className="services-strip__track">
        {[...stripItems, ...stripItems].map((item, i) => (
          <span key={`${item}-${i}`}>
            {item} <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

const offers = [
  {
    title: 'Landing Page Sprint',
    timeline: 'Typically 1 week',
    points: ['One page built to convert', 'Copy structure + design', 'WhatsApp / form leads', 'Fast, mobile-first build'],
  },
  {
    title: 'Business Website',
    timeline: 'Typically 2–3 weeks',
    points: ['Multi-page custom site', 'Services, gallery & contact', 'Google-ready basics', 'You own the code & content'],
    featured: true,
  },
  {
    title: 'AI Automation',
    timeline: 'Typically 1–3 weeks',
    points: [
      'AI chatbot trained on your business',
      'WhatsApp / email auto-replies + lead capture',
      'Booking, invoice & CRM workflows',
      'OpenAI, Zapier, Make or n8n integrations',
    ],
    proof: { to: '/projects#stackchat-ai', label: 'See StackChat AI proof →' },
  },
  {
    title: 'AI Tool / MVP',
    timeline: 'Typically 2–4 weeks',
    points: ['Chatbot or automation', 'Login, dashboard & database', 'Paystack / Korapay payments', 'Launch-ready on Vercel'],
  },
]

export function WaysToWork() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Ways to work with me</p>
          <h2>Pick a starting point, get a clear quote</h2>
          <p>No vague hourly billing. Tell me which fits — I reply within 24 hours with scope, timeline, and price.</p>
        </div>
        <div className="offers__grid">
          {offers.map((offer) => (
            <article key={offer.title} className={`offer-card${offer.featured ? ' offer-card--featured' : ''}`}>
              {offer.featured && <span className="offer-card__pill">Most requested</span>}
              <h3>{offer.title}</h3>
              <p className="offer-card__timeline">{offer.timeline}</p>
              <ul>
                {offer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {offer.proof && (
                <p className="offer-card__proof">
                  <Link to={offer.proof.to}>{offer.proof.label}</Link>
                </p>
              )}
              <Link to="/contact" className={`btn ${offer.featured ? 'btn--primary' : 'btn--outline'}`}>
                Start a Project
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const faqs = [
  {
    q: 'Can you automate replies and follow-ups for my business?',
    a: 'Yes — that is my AI Automation service. I build AI chatbots, WhatsApp and email auto-replies with lead capture, plus booking, invoice and CRM workflows connected through APIs and tools like OpenAI, Zapier, Make or n8n. A typical automation build takes 1–3 weeks; see the StackChat AI demo in Projects for proof.',
  },
  {
    q: 'How do payments work?',
    a: 'We agree the full price before I start. You pay a deposit to begin, and the balance when the site is live and you have approved it. No surprise charges in between.',
  },
  {
    q: 'How long will my project take?',
    a: 'A landing page is typically about a week. A business website or MVP is usually 2–4 weeks, depending on scope. You get a timeline in your quote — and updates as I build.',
  },
  {
    q: 'I am outside Nigeria. Can we still work together?',
    a: 'Yes. I am based in Lagos (GMT+1), which overlaps well with UK/EU hours and US mornings. We communicate on WhatsApp or email, and everything is delivered online.',
  },
  {
    q: 'Do I own my website when it is done?',
    a: 'Completely. The code, content, and accounts are handed over to you. No lock-in, no monthly ransom to keep your own site.',
  },
  {
    q: 'What if I need changes after launch?',
    a: 'Revisions are included during the build, and I stay available after launch for fixes and improvements. Just message me on WhatsApp.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section--alt">
      <div className="container faq__inner">
        <div className="section-header">
          <p className="eyebrow">Before you ask</p>
          <h2>Questions buyers usually have</h2>
        </div>
        <div className="faq__list">
          {faqs.map((item, i) => (
            <div key={item.q} className={`faq__item${open === i ? ' is-open' : ''}`}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {item.q}
                <span aria-hidden="true">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
