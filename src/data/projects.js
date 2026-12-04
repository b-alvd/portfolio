export const projects = [
  {
    id: '01',
    name: 'Portfolio - Smokoue',
    link: 'https://smokoue.fr',
    kind: 'Client',
    image: '/projects/smokoue.jpg',
    desc: 'Portfolio one-page pour Smokoue, miniamaker.',
    tags: ['React', 'Vite', 'CSS', 'Framer Motion'],
    details: `Smokoue, miniamaker ayant généré plus de 7 millions de vues pour ses clients, avait besoin d'un portfolio qui reflète son univers visuel et qui mette en valeur son travail de façon immersive plutôt que de se contenter d'une simple galerie d'images.

  L'enjeu principal était de créer une expérience qui capte l'attention dès l'ouverture. J'ai conçu une animation d'intro avec un fond noir, l'avatar de Smokoue qui apparaît en zoom progressif puis s'efface, avant que deux volets s'écartent latéralement pour révéler la page.

  Le portfolio lui-même repose sur un système de défilement infini : 25 miniatures réparties sur 5 lignes qui scrollent en alternance gauche/droite à des vitesses différentes, donnant un effet vivant et dynamique. Les 17 créateurs/clients défilent également en boucle avec leur photo et leur nombre d'abonnés.

  La section avant/après était techniquement le défi le plus intéressant : un slider interactif où l'utilisateur fait glisser une barre pour révéler la miniature retravaillée par Smokoue.

  Le site est entièrement responsive avec une navbar hamburger sur mobile, et intègre les métadonnées Open Graph pour générer une preview soignée lors du partage du lien.`,
  },
  {
    id: '02',
    name: 'Nebulor',
    link: 'https://nebulor.vercel.app/',
    image: '/projects/nebulor.jpg',
    kind: 'Client',
    desc: 'Site vitrine (amené à se développer) pour la présentation d\'un webtoon et une boutique liée à ce dernier.',
    tags: ['React', 'Vite', 'CSS', 'Framer Motion'],
    details: `Nebulor est un webtoon de LeZorin, un thriller fantastique où une prophétie sommeillant au cœur de la forêt s’éveille le jour où le dernier enfant apparaît. L’autrice avait besoin d’un site qui reflète l’univers sombre et cosmique de son œuvre, tout en servant de vitrine pour cette dernière et une future boutique.

    L’identité visuelle est tirée directement de la cover : noir profond, cyan turquoise, orange brûlé, violet. Un fond étoilé animé tourne en permanence sur toutes les pages, et la typographie du titre est préservée pour rester fidèle à l’univers graphique du webtoon.

    La page Personnages propose une expérience immersive en scroll snap plein écran, chaque personnage occupe toute la hauteur de l’écran, avec son image, son rang coloré et ses capacités. Une navigation latérale permet de sauter directement à n’importe quel personnage.

    La boutique présente les futurs produits: affiches, stickers, merch, goodies.`,
  },
  {
    id: '03',
    name: 'ZorAnim',
    link: 'https://zoranim.vercel.app/',
    image: '/projects/zoranim.jpg',
    kind: 'Communautaire',
    desc: 'Plateforme de streaming pour animateurs 2D indépendants.',
    tags: ['Next.JS', 'React', 'TypeScript', 'Turso', 'Cloudinary'],
    details: `ZorAnim est la plateforme officielle de streaming d’animation de la communauté de LeZorin, les Zorins. Elle rassemble en un seul endroit les films et séries d’animation créés par les membres de la communauté : artistes solo ou studios.

    Les spectateurs y regardent gratuitement ces créations depuis leur navigateur. Ils peuvent les noter, les commenter, se faire une liste de favoris et suivre des avant-premières diffusées en direct. Les créateurs y trouvent une vitrine : ils obtiennent un statut d’artiste, fondent ou rejoignent un studio, publient leurs œuvres et ont leur propre page. L’équipe gère tout depuis un panneau d’administration : validation des contenus, modération et programmation des sorties.`,
  },
  {
    id: '04',
    name: 'VOID Pack',
    link: 'https://void-pack.fr/',
    image: '/projects/void-pack.jpg',
    kind: 'Communautaire',
    desc: 'Jeu de cartes à collectionner en ligne : ouverture de boosters, collection, échanges et duels entre joueurs.',
    tags: ['Next.JS', 'React', 'TypeScript', 'Zustand', 'Turso', 'Twitch Auth'],
    details: `VOID Pack est un jeu de cartes à collectionner en ligne, gratuit, créé pour la communauté Twitch de LeZorin.

    Les joueurs se connectent avec leur compte Twitch. Ils ouvrent des boosters de cartes réparties en cinq raretés (Commune, Rare, Épique, Légendaire et VOID) et complètent leur collection, avec des cartes inspirées de la communauté et des illustrations créditées aux artistes. Ils peuvent ensuite échanger leurs cartes entre amis ou sur un marché public, et s’affronter en duels au tour par tour avec un classement par saison.

    Récompenses quotidiennes, missions, succès et niveaux font progresser les joueurs au jour le jour. Pendant les lives, les viewers peuvent gagner des boosters en échangeant leurs points de chaîne Twitch.`,
  },
]
