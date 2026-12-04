import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '../components/Icons'
import { openQuote } from '../components/QuoteModal'
import './Contact.css'

const API_URL = 'https://portfolio-email-back-tau.vercel.app/api/send-email'

export default function Contact() {
  const ref = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    try {
      const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
      if (data.success) setForm({ name: '', email: '', subject: '', message: '' })
    } catch { setStatus('error') }
  }

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">06</span>Contact</h2>

        <div className="contact__inner">
          <div className="contact__info reveal-child">
            <p className="contact__title">Parlons de votre <em className="serif">projet</em><span className="accent">.</span></p>
            <p className="contact__lead">Une idée, un projet, une collaboration ?</p>
            <a href="mailto:b-alvd@basilealeveque.fr" className="contact__email">b-alvd@basilealeveque.fr</a>
            <p className="contact__desc">
              Je lis tous mes messages et réponds rapidement. Vous pouvez aussi passer par le formulaire,
              ou voir mon code sur{' '}
              <a href="https://github.com/b-alvd" target="_blank" rel="noopener noreferrer" className="link">
                GitHub <ArrowUpRightIcon size={14} />
              </a>.
            </p>
            <p className="contact__desc">
              Besoin d’un devis ?{' '}
              <button className="link" onClick={() => openQuote()}>Remplir le formulaire de devis <ArrowRightIcon size={14} /></button>
            </p>
          </div>

          <div className="contact__form-wrap reveal-child" style={{ '--delay': '0.1s' }}>
            {status === 'success' ? (
              <div className="contact__success">
                <span className="contact__success-icon"><CheckIcon size={22} /></span>
                <h3>Message envoyé !</h3>
                <p>Je vous réponds dans les plus brefs délais.</p>
                <button className="btn btn--secondary" onClick={() => setStatus('idle')}>Envoyer un autre message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="cf">
                <div className="cf-row">
                  <div className="cf-field">
                    <label htmlFor="cf-name">Nom</label>
                    <input id="cf-name" type="text" name="name" placeholder="Votre nom" autoComplete="name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="cf-email">Email</label>
                    <input id="cf-email" type="email" name="email" placeholder="vous@exemple.fr" autoComplete="email" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="cf-field">
                  <label htmlFor="cf-subject">Sujet</label>
                  <input id="cf-subject" type="text" name="subject" placeholder="De quoi s'agit-il ?" value={form.subject} onChange={handleChange} required />
                </div>
                <div className="cf-field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" name="message" rows={5} placeholder="Décrivez votre projet..." value={form.message} onChange={handleChange} required />
                </div>
                {status === 'error' && <p className="cf-error" role="alert">Erreur lors de l'envoi. Réessayez ou contactez-moi par email.</p>}
                <button type="submit" className="btn btn--primary cf-submit" disabled={status === 'loading'}>
                  {status === 'loading'
                    ? <><span className="cf-spin" /> Envoi...</>
                    : <>Envoyer le message <ArrowRightIcon /></>}
                </button>
                <p className="cf-legal">
                  Vos informations servent uniquement à vous répondre.{' '}
                  <a href="/confidentialite" target="_blank" rel="noopener" className="link">En savoir plus</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
