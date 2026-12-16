import { useState } from 'react'
import { Link } from 'react-router-dom'
import { skillCategories } from '../data/site'

export default function SkillsSection({ preview = false }) {
  const [openId, setOpenId] = useState(skillCategories[0]?.id)

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Skills &amp; expertise</p>
          <h2>
            What I can build <span className="text-gradient">for you</span>
          </h2>
          <p>
            Four areas, no inflated percentages. Tap a card to see exactly what
            is included — and the work that proves it.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category) => {
            const isOpen = openId === category.id
            return (
              <article
                key={category.id}
                className={`skill-card${isOpen ? ' skill-card--open' : ''}`}
              >
                <button
                  type="button"
                  className="skill-card__head"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : category.id)}
                >
                  <span className="skill-card__icon" aria-hidden="true">
                    {category.icon}
                  </span>
                  <span className="skill-card__titles">
                    <strong>{category.title}</strong>
                    <span>{category.description}</span>
                  </span>
                  <span className="skill-card__toggle" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div className="skill-card__pills">
                  {category.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                {isOpen && (
                  <div className="skill-card__detail">
                    <ul>
                      {category.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="skill-card__proof">
                      <span>Proof:</span> {category.proof}
                    </p>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {preview && (
          <p className="skills__more">
            <Link to="/skills">Explore all skills →</Link>
          </p>
        )}
      </div>
    </section>
  )
}
