import { GitHubIcon, MailIcon } from './Icons'
import { legalPages } from '../data/legal'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="/#hero" aria-label="Retour en haut">
            <img src="/logo.webp" alt="Basile" className="footer__logo-img logo-img" />
          </a>
          <p className="footer__copy">© {new Date().getFullYear()} Basile ALEVEQUE</p>
        </div>
        <nav className="footer__legal" aria-label="Informations légales">
          {legalPages.map(p => <a key={p.path} href={p.path}>{p.label}</a>)}
        </nav>
        <div className="footer__socials">
          <a href="https://github.com/b-alvd" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubIcon size={16} />
          </a>
          <a href="mailto:b-alvd@basilealeveque.fr" aria-label="Email">
            <MailIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
