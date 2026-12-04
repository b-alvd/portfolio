import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

const code = `export default {
  name: "Basile ALEVEQUE",
  role: "Full Stack Developer",
  location: "France",

  stack: {
    front:  ["React", "Vite", "TS", "CSS"],
    back:   ["Next.js", "Node.js", "MySQL"],
    autres: ["Lua", "FiveM"],
  },

  building: ["QaRt", "Clients"],
  learning: ["Docker"],

  available: true, // open to work
}`

// Coloration syntaxique minimale : chaînes, commentaires, mots-clés, clés d'objet
const TOKENS = /("[^"]*")|(\/\/.*)|\b(export|default|true|false)\b|(\w+)(?=\s*:)/g

function highlight(src) {
  const out = []
  let last = 0
  for (const m of src.matchAll(TOKENS)) {
    if (m.index > last) out.push(src.slice(last, m.index))
    const cls = m[1] ? 'str' : m[2] ? 'com' : m[3] ? 'kw' : 'key'
    out.push(<span key={m.index} className={`tok-${cls}`}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(src.slice(last))
  return out
}

export default function About() {
  const ref = useScrollReveal()
  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">01</span>À propos</h2>

        <div className="about__inner">
          <div className="about__text reveal-child">
            <p className="section-title">Du code propre, des produits qui <em className="serif accent">claquent</em>.</p>
            <p className="about__desc">
              Passionné par le web depuis plusieurs années, je construis des interfaces soignées et des
              architectures solides. J'aime autant le détail visuel côté front que la robustesse côté back.
            </p>
            <p className="about__desc">
              SaaS de A à Z, applications web React, API. Je m'investis à fond dans chaque projet,
              de la maquette au déploiement.
            </p>
          </div>

          <figure className="about__code-wrap reveal-child" style={{ '--delay': '0.1s' }}>
            <figcaption className="about__filename">basile.config.js</figcaption>
            <pre className="about__code"><code>{highlight(code)}</code></pre>
          </figure>
        </div>
      </div>
    </section>
  )
}
