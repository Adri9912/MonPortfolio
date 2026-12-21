export const profile = {
  firstName: 'Adrien',
  lastName: 'Calvayrac',
  location: 'Lyon, France',
  availabilityDate: 'janvier 2027',
  email: 'adri.calvay@gmail.com',
  cv: './documents/CV_Adrien_Gestion_Projet_Digital_Marketing.pdf',
  contactForm: 'https://formspree.io/f/maeewdjg',
  github: 'https://github.com/Adri9912',
  linkedin: 'https://www.linkedin.com/in/adrien-calvayrac-97168914a/',
};

export const chapters = [
  { title: 'Management', heading: 'Faire avancer une équipe.', highlight: 'équipe', text: 'Mon Master en Management de Projet et mon expérience en management m’ont appris à organiser le travail, à coordonner une équipe et à garder le cap sur un objectif commun.' },
  { title: 'Reconversion', heading: 'Changer de cap.', highlight: 'cap', text: 'J’ai choisi de me reconvertir dans l’informatique. J’avais envie de passer de la coordination à la construction, et de comprendre comment une idée devient une application.' },
  { title: 'Développement', heading: 'Apprendre en construisant.', highlight: 'construisant', text: 'Depuis septembre 2026, je suis en Pré-MSc à Epitech Lyon. Je développe des projets web pour mettre en pratique ce que j’apprends, de l’interface au backend.' },
  { title: 'Création', heading: 'Relier les deux métiers.', highlight: 'deux métiers', text: 'Ce que je veux développer aujourd’hui, ce sont des applications pensées pour leurs utilisateurs et des projets que l’on sait organiser, expliquer et faire avancer en équipe.' },
];

export const projects = [
  {
    id: 'ligue-1-live', name: 'Ligue 1 Live', type: 'Projet personnel',
    description: 'Suivre les matchs de son club et voir où il se situe au classement de Ligue 1.',
    need: 'Un soir de match, un supporter veut connaître le score de son équipe et savoir ce que ce résultat change au classement.',
    role: 'J’ai conçu l’interface et relié Vue à Laravel. J’ai mis en place un cache pour limiter les appels à l’API tout en actualisant les scores plus souvent pendant les matchs.',
    shipped: 'Le supporter retrouve les rencontres, les scores et le classement sur la même page. Il peut aussi filtrer par club et consulter les actualités.',
    image: 'ligue1-live-apercu', mobileImage: './assets/ligue1-live-mobile.webp', tech: ['Vue 3', 'Laravel', 'Tailwind CSS', 'API-Football'],
    url: 'https://ligue1-live.alwaysdata.net/', source: 'https://github.com/Adri9912/Ligue1-live',
  },
  {
    id: 'evolift', name: 'Evolift', type: 'Projet personnel · V1',
    description: 'Un carnet de musculation pour préparer ses séances et comparer ses performances d’une semaine à l’autre.',
    need: 'À la salle, comment retrouver la charge utilisée la dernière fois et noter ses séries sans interrompre sa séance ?',
    role: 'J’ai développé une première version avec une seule saisie par exercice. Chaque modification est enregistrée sur l’appareil pour pouvoir reprendre une séance interrompue.',
    shipped: 'On crée son programme, puis on note ses charges et ses répétitions. Les graphiques permettent de suivre les progrès par exercice et l’historique peut être exporté.',
    image: 'evolift-v1-apercu', mobileImage: './assets/evolift-mobile.webp', tech: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    url: 'https://adri9912.github.io/evolift/', source: 'https://github.com/Adri9912/evolift',
  },
  {
    id: 'build-ton-pc', theme: 'coral', name: 'Build ton PC', type: 'Projet personnel · Prototype',
    description: 'Préparer un nouveau PC ou améliorer le sien en estimant le coût des pièces à acheter.',
    need: 'Quand on change de carte graphique, par exemple, on veut savoir quelles pièces garder et combien coûtera réellement la mise à niveau.',
    role: 'J’ai conçu deux parcours, l’un pour assembler un PC neuf, l’autre pour améliorer une machine existante. Le calcul du budget exclut les pièces conservées.',
    shipped: 'Le prototype estime le total, signale les prix manquants et vérifie certaines compatibilités. On peut enregistrer sa configuration dans le navigateur pour la reprendre plus tard.',
    image: 'build-ton-pc-apercu', mobileImage: './assets/build-ton-pc-mobile.webp',
    tech: ['Vue 3', 'JavaScript', 'Vite', 'CSS', 'localStorage'],
    url: 'https://build-ton-pc.onrender.com/',
  },
  {
    id: 'job-board', theme: 'board', name: 'Job Board', type: 'Epitech · En binôme',
    description: 'Une plateforme qui réunit la publication d’offres, le dépôt de candidatures et leur suivi.',
    need: 'Un candidat doit pouvoir postuler, un recruteur consulter les réponses à ses offres et un administrateur gérer les accès.',
    role: 'Sur ce projet en binôme à Epitech, j’ai créé des routes Laravel pour relier les écrans au serveur et participé aux tests de l’application.',
    shipped: 'Les candidats consultent les offres et postulent en ligne. Les recruteurs gèrent les candidatures reçues et les droits d’accès dépendent du rôle de chaque compte.',
    image: 'job-board-offres', tech: ['Laravel', 'PHP', 'MySQL', 'HTML/CSS/JS'],
    source: 'https://github.com/Adri9912/Job-Board',
  },
];

export const gallery = [
  {
    id: 'the-last-stand', name: 'The Last Stand', type: 'Projet en cours de réalisation',
    description: 'Un jeu de combat en 2D où trois héros au choix affrontent trois gardiens, puis le maître de l’arène.',
    need: 'Comment donner au joueur une raison de varier ses actions à chaque tour ?',
    role: 'À trois, nous avons conçu des héros aux styles de combat différents et utilisé UML pour représenter leurs compétences. Le jeu est développé en Java avec JavaFX.',
    shipped: 'À chaque tour, le joueur peut attaquer, utiliser une compétence ou boire une potion. Garder la potion pour le prochain duel peut faire la différence.',
    roleLabel: 'En équipe', needLabel: 'Le défi',
    tech: ['Java', 'JavaFX', 'Programmation orientée objet', 'UML', 'Design patterns'],
  },
  {
    id: 'portfolio-personnel', name: 'Portfolio personnel', type: 'Site personnel',
    description: 'Une première version de mon portfolio, conçue pour présenter ma reconversion et mes projets web.',
    need: 'Un recruteur qui découvre mon profil doit pouvoir relier mon expérience en management à mes premières réalisations en développement.',
    role: 'J’ai conçu et développé les pages en HTML, CSS et JavaScript, puis adapté leur mise en page aux écrans mobiles.',
    shipped: 'Le site permet de parcourir mes projets, de découvrir mon parcours et de retrouver mes coordonnées pour une alternance.',
    image: 'portfolio-v2-apercu', tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://adri9912.github.io/MonPortfolio/ancien/',
  },
];

export const skills = [
  { label: 'Développement', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'React', 'Java', 'SQL'] },
  { label: 'Outils', items: ['Git', 'GitHub', 'VS Code', 'Maven', 'UML'] },
  { label: 'Gestion de projet', items: ['Planification', 'Organisation', 'Coordination', 'Communication', 'Travail en équipe'] },
];
