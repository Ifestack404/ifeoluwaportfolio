import { team } from '../data/site'

export default function Team() {
  return (
    <section className="team section section--alt" id="team">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Our team</p>
          <h2>Meet the team</h2>
          <p>
            Extra engineering depth behind IFE STACK builds — full-stack development and AI
            engineering for products that need to ship and hold up in production.
          </p>
        </div>

        {team.map((member) => (
          <article className="about__layout team__member" key={member.name}>
            <div className="about__photo">
              <img
                src={member.photo}
                alt={`${member.name} — ${member.role}`}
                className="about__image team__image"
                width={560}
                height={846}
                loading="lazy"
              />
              <div className="about__photo-meta">
                <span className="about__photo-status" />
                <div>
                  <strong>{member.name}</strong>
                  <small>{member.role}</small>
                </div>
              </div>
            </div>

            <div className="about__content team__content">
              <p className="eyebrow">{member.role}</p>
              <h3>{member.name}</h3>
              <p className="about__lead">{member.alias}</p>
              {member.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="about__actions">
                <a
                  href={member.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  View portfolio
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
