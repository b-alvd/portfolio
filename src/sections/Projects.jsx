import { useCallback, useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/projects'
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from '../components/Icons'
import './Projects.css'

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const paragraphs = project.details.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog" aria-modal="true" aria-labelledby="modal-title"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal__head">
          <div>
            <span className="modal__meta">{project.id} · {project.kind}</span>
            <h3 id="modal-title" className="modal__name">{project.name}</h3>
          </div>
          <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Fermer">
            <CloseIcon />
          </button>
        </div>

        {project.image && <img src={project.image} alt="" className="modal__image" />}

        <p className="modal__tags">{project.tags.join(' · ')}</p>

        <div className="modal__body">
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            Voir le projet <ArrowUpRightIcon />
          </a>
        )}
      </div>
    </div>
  )
}

// Aperçu flottant qui suit la souris avec un léger retard (desktop uniquement)
function useFollowCursor(targetRef) {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, frame = 0
    const onMove = (e) => { x = e.clientX; y = e.clientY }
    const tick = () => {
      cx += (x - cx) * 0.14
      cy += (y - cy) * 0.14
      const tilt = Math.max(-8, Math.min(8, (x - cx) * 0.08))
      targetRef.current?.style.setProperty('transform', `translate3d(${cx}px, ${cy}px, 0) rotate(${tilt}deg)`)
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(frame) }
  }, [targetRef])
}

export default function Projects() {
  const ref = useScrollReveal()
  const [activeId, setActiveId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const previewRef = useRef(null)
  const opened = projects.find(p => p.id === activeId)
  const closeModal = useCallback(() => setActiveId(null), [])
  useFollowCursor(previewRef)

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">02</span>Projets</h2>

        <ul className={`plist ${hoveredId ? 'plist--hovering' : ''}`} onMouseLeave={() => setHoveredId(null)}>
          {projects.map((p, i) => (
            <li
              key={p.id}
              className={`prow reveal-child ${hoveredId === p.id ? 'prow--active' : ''}`}
              style={{ '--delay': `${i * .05}s` }}
              onMouseEnter={() => setHoveredId(p.id)}
            >
              <button className="prow__main" onClick={() => setActiveId(p.id)} aria-haspopup="dialog">
                {p.image && <img src={p.image} alt="" className="prow__thumb" loading="lazy" />}
                <span className="prow__num">{p.id}</span>
                <span className="prow__name">{p.name}</span>
                <span className="prow__desc">{p.desc}</span>
                <span className="prow__tags">{p.tags.slice(0, 3).join(', ')}</span>
                <span className="prow__kind">{p.kind}</span>
                <span className="prow__arrow"><ArrowRightIcon size={16} /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={`ppreview ${hoveredId ? 'ppreview--visible' : ''}`} ref={previewRef} aria-hidden="true">
        <div className="ppreview__frame">
          {projects.filter(p => p.image).map(p => (
            <img key={p.id} src={p.image} alt="" className={hoveredId === p.id ? 'is-current' : ''} />
          ))}
        </div>
      </div>

      {opened && <ProjectModal project={opened} onClose={closeModal} />}
    </section>
  )
}
