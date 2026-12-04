import { useScrollReveal } from '../hooks/useScrollReveal'
import { ArrowUpRightIcon } from '../components/Icons'
import './Stack.css'

const categories = [
  {
    label: 'Front',
    techs: [
      ['React', 'https://react.dev'],
      ['Next.js', 'https://nextjs.org'],
      ['Vite', 'https://vite.dev'],
      ['TypeScript', 'https://www.typescriptlang.org'],
      ['Tailwind CSS', 'https://tailwindcss.com'],
      ['Framer Motion', 'https://motion.dev'],
      ['React Native', 'https://reactnative.dev'],
    ],
  },
  {
    label: 'Back',
    techs: [
      ['Node.js', 'https://nodejs.org'],
      ['Next.js API', 'https://nextjs.org/docs'],
      ['PHP', 'https://www.php.net'],
      ['MySQL', 'https://www.mysql.com'],
      ['Turso / SQLite', 'https://turso.tech'],
      ['REST API', 'https://developer.mozilla.org/fr/docs/Glossary/REST'],
    ],
  },
  {
    label: 'Outils',
    techs: [
      ['Git / GitHub', 'https://github.com'],
      ['Vercel', 'https://vercel.com'],
      ['Figma', 'https://www.figma.com'],
      ['Linux / CLI', 'https://www.kernel.org'],
      ['Cloudinary', 'https://cloudinary.com'],
      ['Lua · FiveM', 'https://fivem.net'],
    ],
    learning: [['Docker', 'https://www.docker.com']],
  },
]

export default function Stack() {
  const ref = useScrollReveal()
  return (
    <section className="section stack" id="stack" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">04</span>Stack</h2>

        <div className="stack__cols">
          {categories.map((cat, i) => {
            const items = [
              ...cat.techs.map(([name, url]) => ({ name, url })),
              ...(cat.learning ?? []).map(([name, url]) => ({ name, url, learning: true })),
            ]
            return (
              <div key={cat.label} className="stack__col">
                <h3 className="stack__label">{cat.label}</h3>
                <ul className="stack__list">
                  {items.map((t, j) => (
                    <li key={t.name} style={{ '--j': i * 2 + j }}>
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="stack__link">
                        {t.name}
                        {t.learning && <span className="stack__learning"> (j'apprends)</span>}
                        <ArrowUpRightIcon size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
