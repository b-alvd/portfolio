// Informations utilisées dans les pages légales.
// ⚠️ Remplace chaque valeur « À COMPLÉTER » avant la mise en ligne : elles s'affichent surlignées sur le site.
export const TODO = 'À COMPLÉTER'

export const editor = {
  name: 'Basile ALEVEQUE',
  status: 'Entrepreneur individuel (micro-entreprise)', // à adapter si besoin
  siret: '92955046500017',
  address: TODO, // adresse postale ou de domiciliation
  email: 'b-alvd@basilealeveque.fr',
  site: 'basilealeveque.fr',
  vatExempt: true, // micro-entreprise en franchise de TVA → mention art. 293 B du CGI
}

export const host = {
  name: 'Vercel Inc.',
  address: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
  site: 'https://vercel.com',
}

export const mailHost = {
  name: 'OVH SAS',
  address: '2 rue Kellermann, 59100 Roubaix, France',
  site: 'https://www.ovhcloud.com',
}

export const updatedAt = '4 décembre 2026'

export const legalPages = [
  { path: '/mentions-legales', label: 'Mentions légales' },
  { path: '/confidentialite', label: 'Confidentialité' },
  { path: '/cgv', label: 'CGV' },
]
