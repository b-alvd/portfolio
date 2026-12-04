import { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader({ onDone }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => {
      setLeaving(true)
      // Déclenche les animations d'entrée du hero pendant que le loader s'efface
      document.documentElement.classList.add('is-loaded')
    }, 900)
    const t2 = setTimeout(() => onDone(), 1300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className={`loader ${leaving ? 'loader--exit' : ''}`} aria-hidden="true">
      <img src="/logo.webp" alt="" className="loader__logo logo-img" />
      <div className="loader__bar"><span /></div>
    </div>
  )
}
