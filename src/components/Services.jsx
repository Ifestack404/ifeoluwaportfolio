import { Link } from 'react-router-dom'
import { services } from '../data/site'

export default function Services() {
  return (
    <section className="services section">
      <div className="container">
        <div className="services__grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {service.link && (
                <p className="service-card__link">
                  <Link to={service.link.to}>{service.link.label}</Link>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
