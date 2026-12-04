import { useScrollReveal } from '../hooks/useScrollReveal'
import './Experience.css'

const experiences = [
  { year: '2025 – présent', title: 'Développeur Full Stack', company: 'Freelance · Indépendant', desc: 'QaRt (SaaS), projets clients, ... Du prototype à la prod.', tags: ['React', 'Next.js', 'Vite', 'TypeScript', 'MySQL', 'Lua', 'Figma', 'PHP', 'Git'], current: true },
  { year: '2023 – 2024', title: 'Formation « Développeur Web et Web Mobile »', company: 'Human Booster', desc: 'Obtention d\'un diplôme de niveau Bac +2.', tags: ['API REST', 'JavaScript', 'UML', 'Linux', 'Angular', 'PHP'] },
  { year: '2021 – 2023', title: 'Baccalauréat STI2D', company: 'Lycée', desc: 'Option ITEC (Innovation Technologique et Écoconception).', tags: [] },
]

export default function Experience() {
  const ref = useScrollReveal()
  return (
    <section className="section experience" id="experience" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">04</span>Parcours</h2>

        <ol className="timeline">
          {experiences.map((exp, i) => (
            <li key={exp.year} className="tl-item reveal-child" style={{ '--delay': `${i * .08}s` }}>
              <div className="tl-year">
                {exp.year}
              </div>
              <div className="tl-body">
                <h3 className="tl-title">{exp.title}</h3>
                {exp.company && <p className="tl-company">{exp.company}</p>}
                <p className="tl-desc">{exp.desc}</p>
                {exp.tags.length > 0 && (
                  <p className="tl-tags">{exp.tags.join(', ')}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
