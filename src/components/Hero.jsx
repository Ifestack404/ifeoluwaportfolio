import { Link } from 'react-router-dom'
import { profile, stats } from '../data/site'
import { myWebsites } from '../data/myWebsites'
import LogoHeroCanvas from './LogoHeroCanvas'

// Built work (real screenshots) mixed with things I can build next
// (concept cards) — so the hero shows range, not only past projects.
const futureBuilds = [
  { title: 'E-commerce Store', icon: '🛒', hue: 24 },
  { title: 'SaaS Dashboard', icon: '📊', hue: 210 },
  { title: 'Booking System', icon: '📅', hue: 160 },
  { title: 'AI Chatbot', icon: '🤖', hue: 265 },
  { title: 'Fintech & Payments', icon: '💳', hue: 190 },
  { title: 'Restaurant Website', icon: '🍽️', hue: 8 },
  { title: 'Real Estate Listings', icon: '🏠', hue: 95 },
  { title: 'Fitness App', icon: '🏋️', hue: 330 },
]

const marqueeItems = []
const shotItems = myWebsites.map((site) => ({ type: 'shot', ...site }))
const conceptItems = futureBuilds.map((item, i) => ({ type: 'concept', id: `future-${i}`, ...item }))
for (let i = 0; i < Math.max(shotItems.length, conceptItems.length); i += 1) {
  if (shotItems[i]) marqueeItems.push(shotItems[i])
  if (conceptItems[i * 2]) marqueeItems.push(conceptItems[i * 2])
  if (conceptItems[i * 2 + 1]) marqueeItems.push(conceptItems[i * 2 + 1])
}

function MarqueeCard({ item }) {
  if (item.type === 'shot') {
    return (
      <img
        src={item.image}
        alt=""
        width={320}
        height={200}
        loading="lazy"
        draggable="false"
      />
    )
  }
  return (
    <div
      className="hero-marquee__concept"
      style={{ '--hue': item.hue }}
    >
      <span className="hero-marquee__concept-icon">{item.icon}</span>
      <strong>{item.title}</strong>
      <span className="hero-marquee__concept-tag">I can build this</span>
      <span className="hero-marquee__concept-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </div>
  )
}

function MarqueeRow({ reverse = false }) {
  const items = reverse ? [...marqueeItems].reverse() : marqueeItems
  return (
    <div className={`hero-marquee__row${reverse ? ' hero-marquee__row--reverse' : ''}`}>
      <div className="hero-marquee__track">
        {[...items, ...items].map((item, index) => (
          <MarqueeCard key={`${item.id}-${index}`} item={item} />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero section">
      <div className="hero-marquee" aria-hidden="true">
        <MarqueeRow />
        <MarqueeRow reverse />
      </div>
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <p className="hero__role">{profile.role}</p>

          <h1>
            {profile.headline}{' '}
            <span className="text-gradient">{profile.headlineAccent}</span>
          </h1>

          <p className="hero__lead">{profile.bio}</p>

          <div className="hero__actions">
            <a href="#my-websites" className="btn btn--primary">
              View My Work
            </a>
            <Link to="/contact" className="btn btn--outline">
              Get a Quote
            </Link>
          </div>

          <dl className="hero__stats">
            {stats.map((item) => (
              <div key={item.label} className="hero__stat">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <LogoHeroCanvas />
      </div>
    </section>
  )
}
