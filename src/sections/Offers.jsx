import { useScrollReveal } from '../hooks/useScrollReveal'
import { offers } from '../data/offers'
import { ArrowRightIcon } from '../components/Icons'
import { openQuote } from '../components/QuoteModal'
import './Offers.css'

export default function Offers() {
  const ref = useScrollReveal()
  return (
    <section className="section offers" id="offers" ref={ref}>
      <div className="container section__grid">
        <h2 className="section-label"><span className="section-num">03</span>Offres</h2>

        <div>
          <div className="offers__grid">
            {offers.map((o, i) => (
              <article
                key={o.id}
                className={`offer reveal-child ${o.featured ? 'offer--featured' : ''}`}
                style={{ '--delay': `${i * .08}s` }}
              >
                <div className="offer__head">
                  <span className="offer__num">0{i + 1}</span>
                  {o.featured && <span className="offer__tag">Le plus demandé</span>}
                </div>

                <h3 className="offer__name">{o.name}</h3>
                <p className="offer__desc">{o.desc}</p>

                <p className="offer__price">
                  <span className="offer__price-note">{o.priceNote}</span>
                  <span className="offer__price-value">{o.price}</span>
                </p>

                <ul className="offer__features">
                  {o.features.map(f => <li key={f}>{f}</li>)}
                </ul>

                <div className="offer__foot">
                  <span className="offer__delay">{o.delay}</span>
                  <button className="link offer__cta" onClick={() => openQuote(o.id)}>
                    Demander un devis <ArrowRightIcon size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="offers__note reveal-child">
            Tarifs indicatifs. Chaque projet est différent : le devis est <em className="serif">gratuit</em> et sans engagement.{' '}
            <button className="link" onClick={() => openQuote()}>Décrire mon projet <ArrowRightIcon size={14} /></button>
          </p>
        </div>
      </div>
    </section>
  )
}
