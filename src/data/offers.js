// Offres affichées dans la section « Offres ».
// Les prix sont indicatifs : à ajuster ici, le reste du site suit.
export const offers = [
  {
    id: 'vitrine',
    name: 'Site vitrine',
    desc: 'Un site d’une ou quelques pages pour présenter votre activité et donner envie de vous contacter.',
    price: '500 €',
    priceNote: 'à partir de',
    delay: '~ 2 semaines',
    features: [
      'Design sur mesure',
      'Responsive mobile et tablette',
      'Animations soignées',
      'Formulaire de contact',
      'SEO de base et partage social',
      'Mise en ligne et nom de domaine',
    ],
  },
  {
    id: 'app',
    name: 'Application web',
    desc: 'Une plateforme complète : comptes utilisateurs, base de données, back-office, de la maquette à la prod.',
    price: '1 500 €',
    priceNote: 'à partir de',
    delay: 'selon le projet',
    featured: true,
    features: [
      'Tout ce qu’inclut le site vitrine',
      'Authentification (email, Twitch…)',
      'Base de données et API',
      'Panneau d’administration',
      'Upload et gestion de médias',
      'Accompagnement jusqu’au lancement',
    ],
  },
  {
    id: 'maintenance',
    name: 'Maintenance',
    desc: 'Votre site reste à jour, rapide et sécurisé, et vous avez quelqu’un sous la main quand il faut.',
    price: '30 €',
    priceNote: 'par mois',
    delay: 'sans engagement',
    features: [
      'Mises à jour et sécurité',
      'Petites modifications de contenu',
      'Suivi de l’hébergement',
      'Support par email',
    ],
  },
]
