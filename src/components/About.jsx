import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile, skills, whyHire, portraitSrc } from '../data/site'


// Portrait that dissolves into particles and forms again on a loop —
// the real photo stays clear most of the cycle so buyers still see a face.
function ParticlePortrait({ src, alt }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const imgEl = imgRef.current
    if (!wrap || !canvas || !imgEl) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let raf = 0
    let running = false
    let particles = []
    const ctx = canvas.getContext('2d')

    const build = () => {
      const W = wrap.clientWidth
      const H = wrap.clientHeight
      if (!W || !H) return
      canvas.width = W
      canvas.height = H
      const off = document.createElement('canvas')
      const sw = 140
      const sh = Math.round((H / W) * sw)
      off.width = sw
      off.height = sh
      const octx = off.getContext('2d', { willReadFrequently: true })
      const image = new Image()
      image.src = src
      image.onload = () => {
        // cover-crop matching object-position: 50% 70%
        const scale = Math.max(sw / image.width, sh / image.height)
        const dw = image.width * scale
        const dh = image.height * scale
        octx.drawImage(image, (sw - dw) / 2, (sh - dh) * 0.7, dw, dh)
        const data = octx.getImageData(0, 0, sw, sh).data
        particles = []
        const step = 2
        for (let y = 0; y < sh; y += step) {
          for (let x = 0; x < sw; x += step) {
            const i = (y * sw + x) * 4
            particles.push({
              x: (x / sw) * W,
              y: (y / sh) * H,
              r: data[i], g: data[i + 1], b: data[i + 2],
              angle: Math.random() * Math.PI * 2,
              dist: 24 + Math.random() * 90,
              size: 1.4 + Math.random() * 1.8,
              wobble: Math.random() * Math.PI * 2,
            })
          }
        }
      }
    }

    const cycle = 8000 // ms: hold clear, dissolve, drift, reform
    const dispersion = (t) => {
      const p = (t % cycle) / cycle
      if (p < 0.38) return 0
      if (p < 0.56) return (p - 0.38) / 0.18
      if (p < 0.68) return 1
      if (p < 0.88) return 1 - (p - 0.68) / 0.2
      return 0
    }

    const draw = (t) => {
      if (!running) return
      const raw = dispersion(t)
      const d = raw * raw * (3 - 2 * raw) // smoothstep
      imgEl.style.opacity = String(1 - d)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (d > 0.01) {
        for (const pt of particles) {
          const swirl = d * 0.9
          const x = pt.x + Math.cos(pt.angle + swirl) * pt.dist * d + Math.sin(t / 500 + pt.wobble) * 3 * d
          const y = pt.y + Math.sin(pt.angle + swirl) * pt.dist * d - d * 26 + Math.cos(t / 600 + pt.wobble) * 3 * d
          ctx.fillStyle = `rgba(${pt.r},${pt.g},${pt.b},${0.25 + d * 0.75})`
          ctx.beginPath()
          ctx.arc(x, y, pt.size * (0.7 + d * 0.6), 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    build()
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true
        raf = requestAnimationFrame(draw)
      } else if (!entry.isIntersecting && running) {
        running = false
        cancelAnimationFrame(raf)
        imgEl.style.opacity = '1'
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }, { threshold: 0.25 })
    observer.observe(wrap)
    window.addEventListener('resize', build)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', build)
    }
  }, [src])

  return (
    <div className="particle-portrait" ref={wrapRef}>
      <img ref={imgRef} src={src} alt={alt} className="about__image" width={640} height={800} />
      <canvas ref={canvasRef} className="particle-portrait__canvas" aria-hidden="true" />
    </div>
  )
}

export default function About() {
  return (
    <section className="about section">
      <div className="container">
        <div className="about__layout">
          <div className="about__photo">
            <ParticlePortrait src={portraitSrc} alt={`${profile.name} — ${profile.role}`} />
            <div className="about__photo-meta">
              <span className="about__photo-status" />
              <div>
                <strong>{profile.name}</strong>
                <small>{profile.role}</small>
              </div>
            </div>
          </div>

          <div className="about__content">
            <p className="eyebrow">The person behind the work</p>
            <h2>{profile.about.headline}</h2>
            <p className="about__lead">{profile.about.lead}</p>
            {profile.about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <ul className="about__points">
              {whyHire.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="about__actions">
              <Link to="/contact" className="btn btn--primary">
                Start a project
              </Link>
              <Link to="/projects" className="btn btn--outline">
                Review live work
              </Link>
            </div>

            <div className="about__meta">
              <div>
                <span className="label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div>
                <span className="label">Availability</span>
                <span>{profile.availability}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about__skills">
          <h3>Skills & tools</h3>
          <ul className="skill-tags">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
