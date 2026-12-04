import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon, CheckIcon, CloseIcon } from './Icons'
import {
  QUOTE_API, projectTypes, contexts, pages, designs, features, budgets, deadlines,
  estimate, formatEstimate,
} from '../data/quote'
import './QuoteModal.css'

const EMPTY = {
  type: '', context: '', pages: '', design: '', features: [],
  budget: '', deadline: '',
  description: '', links: '',
  name: '', email: '', company: '',
}

const STEPS = ['Projet', 'Besoins', 'Budget', 'Détails', 'Contact']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_DESC = 30

// Ouvre la modale depuis n'importe où : openQuote('app')
export const openQuote = (type = '') =>
  window.dispatchEvent(new CustomEvent('quote:open', { detail: { type } }))

function Choice({ multi, name, options, value, onChange, cards, tag }) {
  const isOn = (v) => (multi ? value.includes(v) : value === v)
  const toggle = (v) => {
    if (!multi) return onChange(v)
    onChange(cur => (cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]))
  }
  return (
    <div className={cards ? 'qchoices qchoices--cards' : 'qchoices'} role={multi ? 'group' : 'radiogroup'} aria-label={name}>
      {options.map(o => {
        const id = typeof o === 'string' ? o : o.id
        const label = typeof o === 'string' ? o : (o.label ?? o.id)
        const t = tag?.(o)
        return (
          <button
            type="button" key={id}
            className={`qchoice ${isOn(id) ? 'is-on' : ''}`}
            role={multi ? 'checkbox' : 'radio'} aria-checked={isOn(id)}
            onClick={() => toggle(id)}
          >
            <span className={`qchoice__box ${multi ? 'qchoice__box--sq' : ''}`}>{isOn(id) && <CheckIcon size={11} />}</span>
            <span className="qchoice__text">
              {label}
              {o.hint && <small>{o.hint}</small>}
            </span>
            {t && <span className={`qchoice__tag ${t.cls || ''}`} title={t.title}>{t.text}</span>}
          </button>
        )
      })}
    </div>
  )
}

function Q({ num, title, opt, children }) {
  return (
    <div className="qq" role="group" aria-label={title}>
      <p className="qq__title">
        <span className="qq__num">{num}</span>{title}{opt && <span className="qq__opt">facultatif</span>}
      </p>
      {children}
    </div>
  )
}

// Fait défiler un nombre vers sa nouvelle valeur
function useTween(target, ms = 450) {
  const [val, setVal] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = performance.now(), a = from.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { from.current = target; setVal(target); return }
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms)
      const v = a + (target - a) * (1 - Math.pow(1 - t, 3))
      from.current = v; setVal(v)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return val
}

function Estimate({ est }) {
  const min = useTween(est?.range?.[0] ?? 0)
  const max = useTween(est?.range?.[1] ?? 0)
  const shown = est?.range
    ? formatEstimate({ range: [Math.round(min / 10) * 10, Math.round(max / 10) * 10] })
    : formatEstimate(est)
  return (
    <div className="qest" aria-live="polite">
      <span className="qest__label">Estimation indicative</span>
      <span className="qest__value">{shown}</span>
    </div>
  )
}

const eurTag = (n) => (n < 0 ? '−' : '+') + Math.abs(n).toLocaleString('fr-FR') + ' €'

function buildMessage(f, est) {
  const type = projectTypes.find(t => t.id === f.type)?.label || f.type
  const lines = [
    `Type de projet : ${type}`,
    f.context ? `Contexte : ${f.context}` : null,
    f.type === 'vitrine' && f.pages ? `Pages : ${f.pages}` : null,
    f.design ? `Design : ${f.design}` : null,
    f.features.length ? `Fonctionnalités : ${f.features.join(', ')}` : null,
    `Budget : ${f.budget}`,
    `Délai : ${f.deadline}`,
    `Estimation affichée : ${formatEstimate(est)}`,
    f.company.trim() ? `Entreprise : ${f.company.trim()}` : null,
    f.links.trim() ? `Liens : ${f.links.trim()}` : null,
    '',
    '— Description —',
    f.description.trim(),
  ]
  return lines.filter(l => l !== null).join('\n')
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')
  const [touched, setTouched] = useState(false)
  const bodyRef = useRef(null)

  const set = (k) => (v) => setForm(p => ({ ...p, [k]: typeof v === 'function' ? v(p[k]) : v }))
  const onInput = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const est = estimate(form)
  const off = form.type === 'vitrine' // question « pages » en plus
  const priced = !!est?.range // les prix par option n'ont de sens que pour vitrine / app

  // Ouverture via l'événement global
  useEffect(() => {
    const onOpen = (e) => {
      const type = e.detail?.type
      if (status === 'success') { setForm(EMPTY); setStatus('idle'); setStep(0) }
      if (type) setForm(p => ({ ...p, type }))
      setTouched(false)
      setOpen(true)
    }
    window.addEventListener('quote:open', onOpen)
    return () => window.removeEventListener('quote:open', onOpen)
  }, [status])

  // Escape + verrouillage du scroll
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  useEffect(() => { bodyRef.current?.scrollTo({ top: 0 }) }, [step])

  const errors = [
    !form.type && 'Choisissez un type de projet.',
    null,
    (!form.budget || !form.deadline) && 'Indiquez un budget et un délai.',
    form.description.trim().length < MIN_DESC && `Décrivez votre projet en quelques phrases (${MIN_DESC} caractères minimum).`,
    (!form.name.trim() || !EMAIL_RE.test(form.email.trim())) && 'Renseignez votre nom et un email valide.',
  ]
  const error = touched && errors[step]
  const last = step === STEPS.length - 1

  // Budget sous l'estimation : simple remarque, pas bloquant
  const budgetMax = budgets.find(b => b.id === form.budget)?.max
  const budgetLow = priced && budgetMax !== undefined && budgetMax < est.range[0]

  const featureTag = (o) => {
    if (!priced) return null
    if (o.included?.includes(form.type) || (o.price[0] === 0 && o.price[1] === 0)) return { text: 'inclus', cls: 'is-incl' }
    return { text: eurTag(o.price[0]), title: `Entre ${o.price[0]} et ${o.price[1]} €` }
  }
  const pageTag = (o) => (o.price[0] === 0 ? { text: 'inclus', cls: 'is-incl' } : { text: eurTag(o.price[0]) })
  const factorTag = (o) => (o.factor && o.factor !== 1 && priced
    ? { text: (o.factor > 1 ? '+' : '−') + Math.round(Math.abs(o.factor - 1) * 100) + ' %' }
    : null)

  const next = async () => {
    if (errors[step]) return setTouched(true)
    setTouched(false)
    if (!last) return setStep(s => s + 1)

    setStatus('loading')
    const type = projectTypes.find(t => t.id === form.type)?.label || 'Projet'
    try {
      const res = await fetch(QUOTE_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Demande de devis : ${type}`,
          message: buildMessage(form, est),
        }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch { setStatus('error') }
  }

  const back = () => { setTouched(false); setStep(s => Math.max(0, s - 1)) }

  if (!open) return null

  return (
    <div className="modal-overlay quote-overlay" onClick={() => setOpen(false)}>
      <div className="quote" role="dialog" aria-modal="true" aria-labelledby="quote-title" onClick={e => e.stopPropagation()}>
        <header className="quote__head">
          <div>
            <p className="quote__kicker">Demande de devis</p>
            <h2 id="quote-title" className="quote__title">
              {status === 'success' ? <>C’est <em className="serif">envoyé</em><span className="accent">.</span></> : <>{STEPS[step]}<span className="accent">.</span></>}
            </h2>
          </div>
          <button className="modal__close" onClick={() => setOpen(false)} aria-label="Fermer"><CloseIcon /></button>
        </header>

        {status !== 'success' && (
          <div className="quote__steps" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span key={s} className={`quote__step ${i < step ? 'is-done' : ''} ${i === step ? 'is-current' : ''}`}>
                <i />{String(i + 1).padStart(2, '0')}
              </span>
            ))}
          </div>
        )}

        <div className="quote__body" ref={bodyRef}>
          {status === 'success' ? (
            <div className="quote__done">
              <span className="contact__success-icon"><CheckIcon size={22} /></span>
              <p>Merci {form.name.trim().split(' ')[0]} ! J’ai bien reçu votre demande et je reviens vers vous sous 48 h avec un devis détaillé.</p>
              <p className="quote__muted">Un récapitulatif vient de vous être envoyé à <strong>{form.email}</strong>.</p>
            </div>
          ) : (
            <div className="quote__panel" key={step}>
              {step === 0 && <>
                <Q num="a" title="Quel type de projet ?">
                  <Choice cards name="Type" options={projectTypes} value={form.type} onChange={set('type')} />
                </Q>
                <Q num="b" title="Création ou refonte ?" opt>
                  <Choice name="Contexte" options={contexts} value={form.context} onChange={set('context')} />
                </Q>
              </>}

              {step === 1 && <>
                {form.type === 'vitrine' && (
                  <Q num="a" title="Combien de pages ?" opt>
                    <Choice name="Pages" options={pages} value={form.pages} onChange={set('pages')} tag={pageTag} />
                  </Q>
                )}
                <Q num={off ? "b" : "a"} title="Côté design, vous en êtes où ?" opt>
                  <Choice name="Design" options={designs} value={form.design} onChange={set('design')} tag={factorTag} />
                </Q>
                <Q num={off ? "c" : "b"} title="De quoi aurez-vous besoin ?" opt>
                  <p className="qq__hint">
                    Plusieurs choix possibles.{priced && ' L’estimation se met à jour en direct.'}
                  </p>
                  <Choice multi name="Fonctionnalités" options={features} value={form.features} onChange={set('features')} tag={featureTag} />
                </Q>
              </>}

              {step === 2 && <>
                <Q num="a" title="Quel budget envisagez-vous ?">
                  <Choice name="Budget" options={budgets} value={form.budget} onChange={set('budget')} />
                  {budgetLow && (
                    <p className="qq__note">
                      Votre budget est en dessous de l’estimation : pas de souci, on pourra prioriser les fonctionnalités ou avancer par étapes.
                    </p>
                  )}
                </Q>
                <Q num="b" title="Pour quand ?">
                  <Choice name="Délai" options={deadlines} value={form.deadline} onChange={set('deadline')} tag={factorTag} />
                </Q>
              </>}

              {step === 3 && <>
                <Q num="a" title="Parlez-moi de votre projet">
                  <p className="qq__hint">Votre activité, vos objectifs, votre cible, ce qui compte pour vous…</p>
                  <div className="cf-field">
                    <textarea name="description" rows={7} maxLength={3000} value={form.description} onChange={onInput}
                      placeholder="Je lance une marque de vêtements et j’aimerais un site pour…" aria-label="Description du projet" />
                    <span className="qq__count">{form.description.trim().length} / 3000</span>
                  </div>
                </Q>
                <Q num="b" title="Des liens utiles ?" opt>
                  <p className="qq__hint">Site actuel, sites qui vous inspirent, maquette…</p>
                  <div className="cf-field">
                    <input name="links" maxLength={500} value={form.links} onChange={onInput} placeholder="https://…" aria-label="Liens" />
                  </div>
                </Q>
              </>}

              {step === 4 && <>
                <div className="cf-row">
                  <div className="cf-field">
                    <label htmlFor="q-name">Nom</label>
                    <input id="q-name" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={onInput} placeholder="Votre nom" />
                  </div>
                  <div className="cf-field">
                    <label htmlFor="q-email">Email</label>
                    <input id="q-email" name="email" type="email" autoComplete="email" value={form.email} onChange={onInput} placeholder="vous@exemple.fr" />
                  </div>
                </div>
                <div className="cf-field">
                  <label htmlFor="q-company">Entreprise <span className="qq__opt">facultatif</span></label>
                  <input id="q-company" name="company" autoComplete="organization" maxLength={100} value={form.company} onChange={onInput} placeholder="Nom de votre structure" />
                </div>

                <dl className="quote__recap">
                  <div><dt>Projet</dt><dd>{projectTypes.find(t => t.id === form.type)?.label}{form.context && ` · ${form.context}`}</dd></div>
                  {form.features.length > 0 && <div><dt>Besoins</dt><dd>{form.features.join(', ')}</dd></div>}
                  <div><dt>Budget</dt><dd>{form.budget}</dd></div>
                  <div><dt>Délai</dt><dd>{form.deadline}</dd></div>
                </dl>
                <p className="quote__muted quote__disclaimer">
                  L’estimation est indicative : le devis final dépend des détails du projet, et il est gratuit.
                  Vos informations servent uniquement à traiter cette demande (<a href="/confidentialite" target="_blank" rel="noopener" className="link">confidentialité</a>).
                </p>
              </>}
            </div>
          )}
        </div>

        <footer className="quote__foot">
          {status === 'success' ? (
            <button className="btn btn--primary" onClick={() => setOpen(false)}>Fermer</button>
          ) : (
            <>
              {(error || status === 'error') && (
                <p className="quote__error" role="alert">
                  {error || 'Erreur lors de l’envoi. Réessayez ou écrivez-moi directement par email.'}
                </p>
              )}
              <div className="quote__nav">
                {form.type ? <Estimate est={est} /> : <span className="quote__muted">Gratuit et sans engagement</span>}
                <div className="quote__actions">
                  {step > 0 && <button className="link quote__back" onClick={back}>Retour</button>}
                  <button className="btn btn--primary" onClick={next} disabled={status === 'loading'}>
                    {status === 'loading'
                      ? <><span className="cf-spin" /> Envoi…</>
                      : <>{last ? 'Envoyer la demande' : 'Continuer'} <ArrowRightIcon /></>}
                  </button>
                </div>
              </div>
            </>
          )}
        </footer>
      </div>
    </div>
  )
}
