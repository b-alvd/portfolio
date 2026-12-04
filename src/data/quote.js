// Questions et grille tarifaire du formulaire de devis.
// Tous les prix sont des fourchettes [min, max] en euros : ajuste-les ici, l'estimation suit.
export const QUOTE_API = 'https://portfolio-email-back-tau.vercel.app/api/send-email'

// Prix de base par type de projet
export const projectTypes = [
  { id: 'vitrine', label: 'Site vitrine', hint: 'Présenter une activité, un portfolio', base: [500, 800] },
  { id: 'app', label: 'Application web', hint: 'Comptes, données, back-office', base: [1500, 2500] },
  { id: 'maintenance', label: 'Maintenance', hint: 'Faire vivre un site existant', monthly: 30 },
  { id: 'autre', label: 'Autre chose', hint: 'On en parle' }, // pas d'estimation : « sur devis »
]

export const contexts = ['Création from scratch', 'Refonte d’un site existant']

// Nombre de pages (site vitrine uniquement). La base couvre 2 à 5 pages.
export const pages = [
  { id: 'Une seule page', price: [-200, -150] },
  { id: '2 à 5 pages', price: [0, 0] },
  { id: '6 à 10 pages', price: [250, 400] },
  { id: 'Plus de 10 pages', price: [500, 900] },
]

// Multiplicateurs appliqués au total
export const designs = [
  { id: 'J’ai déjà une maquette', factor: 0.85 },
  { id: 'J’ai une idée précise', factor: 1 },
  { id: 'Carte blanche', factor: 1 },
]

// included : types de projet où la fonctionnalité est déjà comprise dans la base
export const features = [
  { id: 'Formulaire de contact', price: [0, 0] },
  { id: 'Blog ou actualités', price: [150, 300] },
  { id: 'Multilingue', price: [150, 350] },
  { id: 'SEO avancé', price: [100, 250] },
  { id: 'Notifications par email', price: [80, 150] },
  { id: 'Recherche et filtres', price: [150, 300] },
  { id: 'Comptes utilisateurs', price: [300, 600], included: ['app'] },
  { id: 'Back-office / admin', price: [400, 700], included: ['app'] },
  { id: 'Upload de fichiers', price: [100, 200], included: ['app'] },
  { id: 'Paiement en ligne', price: [250, 500] },
  { id: 'Réservation / agenda', price: [300, 600] },
  { id: 'Tableau de bord / stats', price: [200, 450] },
  { id: 'Connexion à une API', price: [150, 400] },
  { id: 'Intégration Twitch / Discord', price: [150, 350] },
]

export const budgets = [
  { id: 'Moins de 500 €', max: 500 },
  { id: '500 – 1 000 €', max: 1000 },
  { id: '1 000 – 2 500 €', max: 2500 },
  { id: 'Plus de 2 500 €', max: Infinity },
  { id: 'Je ne sais pas encore' },
]

export const deadlines = [
  { id: 'Urgent (< 1 mois)', factor: 1.15 },
  { id: '1 à 3 mois', factor: 1 },
  { id: 'Pas pressé', factor: 1 },
]

const round50 = (n) => Math.max(0, Math.round(n / 50) * 50)

// Renvoie { range: [min, max] } | { monthly } | null (sur devis / rien choisi)
export function estimate(f) {
  const type = projectTypes.find(t => t.id === f.type)
  if (!type) return null
  if (type.monthly) return { monthly: type.monthly }
  if (!type.base) return null

  let [min, max] = type.base
  const add = ([a, b]) => { min += a; max += b }

  if (type.id === 'vitrine') {
    const p = pages.find(x => x.id === f.pages)
    if (p) add(p.price)
  }
  for (const id of f.features) {
    const feat = features.find(x => x.id === id)
    if (feat && !feat.included?.includes(type.id)) add(feat.price)
  }

  const k = (designs.find(d => d.id === f.design)?.factor ?? 1)
          * (deadlines.find(d => d.id === f.deadline)?.factor ?? 1)

  return { range: [round50(min * k), round50(max * k)] }
}

const eur = (n) => n.toLocaleString('fr-FR') + ' €'

export function formatEstimate(est) {
  if (!est) return 'Sur devis'
  if (est.monthly) return `${eur(est.monthly)} / mois`
  return `${est.range[0].toLocaleString('fr-FR')} – ${eur(est.range[1])}`
}
