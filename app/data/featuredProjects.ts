export interface FeaturedProject {
  name: string;
  tagline: string;
  problem: string;
  role: string;
  highlights: string[];
  technologies: string[];
  status?: string;
  image?: { src: string; alt: string };
  /** Dépôt public ; absent si le code est privé */
  repoUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'DomusLab',
    tagline: 'Plateforme de partage de scénarios domotiques',
    problem:
      'Offrir aux passionnés de maison connectée un lieu pour publier et retrouver des automatisations : objectif, matériel, étapes et difficulté.',
    role: 'Projet individuel de formation : base de données, développement, sécurité et dossier technique.',
    highlights: [
      "Droits visiteur, membre et administrateur contrôlés côté serveur",
      'SQL écrit à la main avec Dapper : recherche, filtres et pagination dans PostgreSQL',
      "Connexion ramenée de plus de 2 minutes à 0,3 s sur 507 comptes, après analyse du plan d'exécution",
    ],
    technologies: ['C#', 'ASP.NET Core MVC', '.NET 10', 'PostgreSQL', 'Dapper', 'Docker'],
    image: {
      src: '/images/projects/domuslab.webp',
      alt: 'Liste des scénarios de DomusLab, avec recherche, filtres par catégorie et niveau de difficulté',
    },
  },
  {
    name: 'JJA DEV LABS',
    tagline: 'Site professionnel avec rendez-vous et suivi des prospects',
    problem:
      'Réunir sur un même site la prise de contact, la réservation de créneaux et le suivi des demandes.',
    role: 'Projet personnel : conception, développement, tests et intégration continue.',
    highlights: [
      'Calendrier de réservation relié aux disponibilités et aux prospects',
      'Administration protégée par connexion Google et double authentification',
      'Tests PHPUnit et contrôles automatiques avec GitHub Actions',
    ],
    technologies: ['PHP 8', 'Symfony 7', 'Doctrine', 'MariaDB', 'Twig', 'Stimulus', 'Tailwind CSS'],
    image: {
      src: '/images/projects/jja-dev-labs.webp',
      alt: 'Page de prise de rendez-vous de JJA DEV LABS, avec le calendrier des créneaux libres',
    },
    repoUrl: 'https://github.com/jeanniardJ/JJA_DEV_LABS',
  },
  {
    name: 'Hytale Prefab Builder',
    tagline: 'Plugin de construction automatique pour serveur de jeu',
    problem:
      'Permettre aux joueurs de bâtir ensemble de grandes structures, sans poser chaque bloc à la main.',
    role: 'Projet personnel : récits utilisateurs, architecture et développement du plugin.',
    highlights: [
      "Interface de sélection des structures et aperçu en hologramme",
      'Coffre de ressources relié au chantier',
      'Construction progressive, bloc par bloc',
    ],
    technologies: ['Java 25', 'Gradle', 'API Hytale'],
    status: 'Prototype en cours',
    repoUrl: 'https://github.com/jeanniardJ/FReZ-Hytale-Mod-Prefab-Builder',
  },
];
