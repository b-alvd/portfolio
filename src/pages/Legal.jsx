import { useEffect } from 'react'
import { editor, host, mailHost, updatedAt, legalPages, TODO } from '../data/legal'
import { ArrowRightIcon } from '../components/Icons'
import Footer from '../components/Footer'
import './Legal.css'

// Valeur à remplir : surlignée tant qu'elle vaut « À COMPLÉTER »
const V = ({ children }) => (children === TODO ? <mark className="legal__todo">{TODO}</mark> : <>{children}</>)
const Mail = () => <a className="link" href={`mailto:${editor.email}`}>{editor.email}</a>
const Ext = ({ href, children }) => <a className="link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>

function Sec({ num, title, children }) {
  return (
    <section className="legal__sec">
      <h2><span className="section-num">{num}</span>{title}</h2>
      <div className="legal__text">{children}</div>
    </section>
  )
}

function Mentions() {
  return <>
    <Sec num="01" title="Éditeur du site">
      <p>
        Le site <strong>{editor.site}</strong> est édité par <strong>{editor.name}</strong>, {editor.status.toLowerCase()}.
      </p>
      <ul>
        <li>SIRET : <V>92955046500017</V></li>
        <li>Email : <Mail /></li>
      </ul>
      <p>Directeur de la publication : {editor.name}.</p>
    </Sec>

    <Sec num="02" title="Hébergement">
      <p>Le site et son service d’envoi de messages sont hébergés par :</p>
      <p><strong>{host.name}</strong> · {host.address} · <Ext href={host.site}>vercel.com</Ext></p>
      <p>La messagerie est hébergée par :</p>
      <p><strong>{mailHost.name}</strong> · {mailHost.address} · <Ext href={mailHost.site}>ovhcloud.com</Ext></p>
    </Sec>

    <Sec num="03" title="Propriété intellectuelle">
      <p>
        Le contenu de ce site (textes, design, code, logo) est la propriété de {editor.name}, sauf mention contraire.
        Toute reproduction, même partielle, sans autorisation écrite préalable est interdite.
      </p>
      <p>
        Les captures et noms des projets présentés restent la propriété de leurs détenteurs respectifs
        et sont affichés avec leur accord, à titre de références.
      </p>
    </Sec>

    <Sec num="04" title="Responsabilité et liens">
      <p>
        Les informations du site sont fournies à titre indicatif, notamment les tarifs et estimations,
        qui ne constituent pas une offre contractuelle : seul un devis signé engage les parties.
      </p>
      <p>Les liens vers des sites tiers sont fournis pour information ; leur contenu n’engage pas l’éditeur.</p>
    </Sec>

    <Sec num="05" title="Données personnelles">
      <p>
        Le traitement des données envoyées via les formulaires est détaillé dans la{' '}
        <a className="link" href="/confidentialite">politique de confidentialité</a>.
      </p>
    </Sec>
  </>
}

function Privacy() {
  return <>
    <Sec num="01" title="Responsable du traitement">
      <p>{editor.name}, joignable à l’adresse <Mail />.</p>
    </Sec>

    <Sec num="02" title="Données collectées">
      <p>Ce site ne collecte des données que si vous les envoyez vous-même :</p>
      <ul>
        <li><strong>Formulaire de contact</strong> : nom, email, sujet, message.</li>
        <li><strong>Formulaire de devis</strong> : nom, email, entreprise (facultatif), réponses au questionnaire, description du projet et liens.</li>
      </ul>
      <p>Aucun compte, aucune publicité, aucun outil de mesure d’audience ni de pistage.</p>
    </Sec>

    <Sec num="03" title="Finalités et base légale">
      <p>
        Ces données servent uniquement à vous répondre et, le cas échéant, à établir un devis.
        Le traitement repose sur des mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD)
        ou sur l’intérêt légitime à répondre aux messages reçus (art. 6.1.f).
      </p>
    </Sec>

    <Sec num="04" title="Destinataires">
      <p>
        Vos données ne sont ni vendues ni partagées. Elles transitent par les prestataires techniques nécessaires :
        {' '}<strong>{host.name}</strong> (hébergement et envoi du formulaire) et <strong>{mailHost.name}</strong> (messagerie).
        Vercel étant établi aux États-Unis, le transfert est encadré par les clauses contractuelles types de la Commission européenne.
      </p>
      <p>
        Les polices d’écriture sont chargées depuis <strong>Google Fonts</strong>, ce qui transmet votre adresse IP à Google
        lors de la visite.
      </p>
    </Sec>

    <Sec num="05" title="Durée de conservation">
      <p>
        Les messages et demandes de devis sont conservés 3 ans après le dernier échange, puis supprimés.
        Si une prestation est réalisée, les documents comptables sont conservés 10 ans, comme l’impose la loi.
      </p>
    </Sec>

    <Sec num="06" title="Cookies et stockage local">
      <p>
        Le site n’utilise aucun cookie. Seule votre préférence de thème (clair ou sombre) est enregistrée
        dans le stockage local de votre navigateur ; elle ne quitte jamais votre appareil.
      </p>
    </Sec>

    <Sec num="07" title="Vos droits">
      <p>
        Vous pouvez à tout moment accéder à vos données, les rectifier, les supprimer, vous opposer à leur traitement
        ou en demander la portabilité en écrivant à <Mail />. Réponse sous un mois maximum.
      </p>
      <p>
        En cas de désaccord, vous pouvez introduire une réclamation auprès de la{' '}
        <Ext href="https://www.cnil.fr/fr/plaintes">CNIL</Ext>.
      </p>
    </Sec>
  </>
}

function Cgv() {
  return <>
    <Sec num="01" title="Objet">
      <p>
        Les présentes conditions encadrent les prestations de {editor.name} ({editor.status.toLowerCase()}, SIRET <V>{editor.siret}</V>) :
        création de sites et d’applications web, et maintenance. Toute commande implique leur acceptation.
      </p>
      <p>
        Les prestations s’adressent exclusivement aux <strong>professionnels</strong> (entreprises, associations,
        travailleurs indépendants), agissant dans le cadre de leur activité.
      </p>
    </Sec>

    <Sec num="02" title="Devis et commande">
      <p>
        Chaque prestation fait l’objet d’un devis gratuit et détaillé, valable 30 jours.
        Les tarifs et l’estimation affichés sur le site sont indicatifs.
        La commande est ferme à réception du devis signé (mention « Bon pour accord ») et de l’acompte.
      </p>
    </Sec>

    <Sec num="03" title="Prix et paiement">
      <ul>
        <li>Prix en euros{editor.vatExempt ? ', TVA non applicable, art. 293 B du CGI' : ' hors taxes'}.</li>
        <li>Acompte de 30 % à la commande, solde à la livraison, avant la mise en ligne définitive.</li>
        <li>Paiement par virement sous 30 jours à compter de la facture.</li>
        <li>
          Tout retard de paiement entraîne des pénalités au taux de 3 fois le taux d’intérêt légal,
          ainsi qu’une indemnité forfaitaire de 40 € pour frais de recouvrement (art. L441-10 du Code de commerce).
        </li>
      </ul>
    </Sec>

    <Sec num="04" title="Déroulement">
      <p>
        Le client fournit les contenus (textes, images, accès) nécessaires dans les délais convenus ;
        un retard de sa part décale d’autant la livraison. Deux séries de retours sont incluses ;
        les demandes supplémentaires ou hors périmètre font l’objet d’un devis complémentaire.
      </p>
      <p>La livraison est réputée acceptée sans réserve écrite dans les 15 jours suivant sa mise à disposition.</p>
    </Sec>

    <Sec num="05" title="Maintenance">
      <p>
        L’offre de maintenance est mensuelle, sans engagement, et résiliable à tout moment par email avec effet
        à la fin du mois en cours. Elle couvre les mises à jour, la sécurité et les petites modifications de contenu ;
        les nouvelles fonctionnalités font l’objet d’un devis.
      </p>
    </Sec>

    <Sec num="06" title="Propriété intellectuelle">
      <p>
        Les droits d’exploitation sur les livrables sont cédés au client à réception du paiement complet.
        Les outils, bibliothèques et briques génériques réutilisables restent la propriété de leur auteur.
        Sauf refus écrit du client, la réalisation peut être présentée comme référence dans ce portfolio.
      </p>
    </Sec>

    <Sec num="07" title="Responsabilité">
      <p>
        {editor.name} est tenu à une obligation de moyens. Sa responsabilité est limitée au montant de la prestation
        concernée et ne couvre pas les dommages indirects, ni les défaillances des services tiers (hébergeur, nom de domaine, API externes).
      </p>
    </Sec>

    <Sec num="08" title="Litiges">
      <p>
        Les présentes conditions sont soumises au droit français. En cas de litige, les parties recherchent
        d’abord une solution amiable. À défaut, le tribunal compétent est celui du ressort du domicile de l’éditeur.
      </p>
    </Sec>
  </>
}

const CONTENT = {
  '/mentions-legales': { title: 'Mentions', em: 'légales', Body: Mentions },
  '/confidentialite': { title: 'Politique de', em: 'confidentialité', Body: Privacy },
  '/cgv': { title: 'Conditions générales de', em: 'vente', Body: Cgv },
}

export const isLegalPath = (path) => path in CONTENT

export default function Legal({ path }) {
  const { title, em, Body } = CONTENT[path]
  const label = legalPages.find(p => p.path === path).label

  useEffect(() => {
    document.title = `${label} · Basile ALEVEQUE`
    document.documentElement.classList.add('is-loaded')
    window.scrollTo(0, 0)
  }, [label])

  return (
    <>
      <header className="legal-nav">
        <div className="container legal-nav__inner">
          <a href="/" aria-label="Accueil"><img src="/logo.webp" alt="Basile" className="legal-nav__logo logo-img" /></a>
          <a href="/" className="link legal-nav__back"><ArrowRightIcon size={14} /> Retour au site</a>
        </div>
      </header>

      <main className="legal">
        <div className="container section__grid">
          <nav className="section-label legal__tabs" aria-label="Pages légales">
            {legalPages.map((p, i) => (
              <a key={p.path} href={p.path} className={p.path === path ? 'is-current' : ''} aria-current={p.path === path ? 'page' : undefined}>
                <span className="section-num">0{i + 1}</span>{p.label}
              </a>
            ))}
          </nav>

          <article>
            <p className="legal__kicker">Informations légales</p>
            <h1 className="legal__title">{title} <em className="serif">{em}</em><span className="accent">.</span></h1>
            <p className="legal__date">Dernière mise à jour : {updatedAt}</p>
            <Body />
          </article>
        </div>
      </main>

      <Footer />
    </>
  )
}
