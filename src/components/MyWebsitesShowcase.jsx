import { Link } from 'react-router-dom'
import { myWebsites } from '../data/myWebsites'
import { isValidWebsiteUrl } from '../utils/websiteUrl'

export default function MyWebsitesShowcase() {
  const liveSites = myWebsites.filter((site) => isValidWebsiteUrl(site.url))

  return (
    <section id="my-websites" className="portfolio-work section section--alt">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Portfolio — live work</p>
          <h2>Websites you can open and review right now</h2>
          <p>
            Live demos and personal projects I designed and developed, labelled honestly.
            Click through, test them on your phone, and see the standard I deliver before
            you hire.
          </p>
        </div>

        <div className="portfolio-work__grid">
          {liveSites.map((site) => {
            const isCode = site.url.includes('github.com')

            return (
              <article key={site.id} id={site.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="portfolio-card">
                <a
                  href={site.url.trim()}
                  className="portfolio-card__preview"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isCode ? `View ${site.name} code on GitHub` : `Open ${site.name} live website`}
                >
                  <span className="portfolio-card__chrome" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <em>{site.name}</em>
                  </span>
                  <span className="portfolio-card__stage">
                    <img
                      src={site.image}
                      alt={`${site.name} preview`}
                      className="portfolio-card__image"
                      width={1280}
                      height={800}
                      loading="lazy"
                    />
                  </span>
                </a>

                <div className="portfolio-card__body">
                  {site.category && (
                    <span className="portfolio-card__category">{site.category}</span>
                  )}
                  <h3>{site.name}</h3>
                  {site.description && <p>{site.description}</p>}
                  <div className="portfolio-card__actions">
                    <a
                      href={site.url.trim()}
                      className="btn btn--primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {isCode ? 'View code' : 'Visit live site'}
                    </a>
                    <Link to="/contact" className="portfolio-card__ask">
                      I want a site like this
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="portfolio-work__close">
          <div>
            <h3>Want a website at this level?</h3>
            <p>
              Send a short brief and I&apos;ll reply with a timeline and quote. You keep the
              source code when we launch.
            </p>
          </div>
          <Link to="/contact" className="btn btn--primary">
            Get a Quote
          </Link>
        </div>
      </div>
    </section>
  )
}
