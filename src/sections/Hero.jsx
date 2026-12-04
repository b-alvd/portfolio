import { useEffect, useRef, useState } from 'react'
import { ArrowUpRightIcon } from '../components/Icons'
import { projects } from '../data/projects'
import './Hero.css'

// Les trois derniers projets, cités dans la phrase d'accroche
const recent = projects.slice(-3).reverse()
const NAME = ['Basile', 'Aleveque']

const parisTime = () =>
  new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' })

export default function Hero() {
  const [time, setTime] = useState(parisTime)
  const nameRef = useRef(null)

  useEffect(() => {
    const id = setInterval(() => setTime(parisTime()), 15000)
    return () => clearInterval(id)
  }, [])

  // Le nom remonte et s'estompe légèrement au scroll
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight)
        nameRef.current?.style.setProperty('--sy', y)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [])

  let charIndex = 0

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero__top hero-in" style={{ '--d': '0s' }}>
          <span>Développeur full stack <span className="hero__sep">/</span> Freelance</span>
          <span className="hero__clock">France · {time}</span>
        </div>

        <h1 className="hero__name" ref={nameRef} aria-label="Basile Aleveque">
          {NAME.map((word, w) => (
            <span key={word} className="hero__line" aria-hidden="true">
              {[...word].map((ch, i) => (
                <span key={i} className="hero__char" style={{ '--i': charIndex++ }}>{ch}</span>
              ))}
              {w === NAME.length - 1 && <span className="hero__char hero__dot" style={{ '--i': charIndex++ }}>.</span>}
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <p className="hero__pitch hero-in" style={{ '--d': '.45s' }}>
            Je conçois et développe des sites et des applications web, <em className="serif">du prototype au déploiement</em>.
            Dernièrement&nbsp;:{' '}
            {recent.map((p, i) => (
              <span key={p.id}>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="hero__project">{p.name}</a>
                {i < recent.length - 2 ? ', ' : i === recent.length - 2 ? ' et ' : '.'}
              </span>
            ))}
          </p>

          <div className="hero__aside hero-in" style={{ '--d': '.55s' }}>
            <p className="hero__status"><span className="dot" /> Disponible pour des missions</p>
            <div className="hero__links">
              <a href="#projects" className="link">Projets</a>
              <a href="#contact" className="link">Contact</a>
              <a href="https://github.com/b-alvd" target="_blank" rel="noopener noreferrer" className="link">
                GitHub <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
