import { Link } from 'react-router-dom'
import { profile, stats } from '../data/site'
import { myWebsites } from '../data/myWebsites'
import LogoHeroCanvas from './LogoHeroCanvas'

const marqueeShots = [...myWebsites, ...myWebsites, ...myWebsites]

function MarqueeRow({ reverse = false }) {
  const shots = reverse ? [...marqueeShots].reverse() : marqueeShots
  return (
    <div className={`hero-marquee__row${reverse ? ' hero-marquee__row--reverse' : ''}`}>
      <div className="hero-marquee__track">
        {[...shots, ...shots].map((site, index) => (
          <img
            key={`${site.id}-${index}`}
            src={site.image}
            alt=""
            width={320}
            height={200}
            loading="lazy"
            draggable="false"
          />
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
