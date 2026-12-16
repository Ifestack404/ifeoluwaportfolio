import { testimonials } from '../data/site'

export default function Testimonials() {
  if (!testimonials.length) return null

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Testimonials</p>
          <h2>What clients say</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="testimonial-card">
              <p>&ldquo;{item.quote}&rdquo;</p>
              <footer>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
