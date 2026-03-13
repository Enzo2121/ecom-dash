export const employees = [
  { id: 1, name: "Jean Dupont", email: "jean.dupont@email.com", avatar: "JD" },
  { id: 2, name: "Marie Martin", email: "marie.martin@email.com", avatar: "MM" },
  { id: 3, name: "Pierre Durant", email: "pierre.durant@email.com", avatar: "PD" },
  { id: 4, name: "Sophie Bernard", email: "sophie.bernard@email.com", avatar: "SB" },
  { id: 5, name: "Lucas Moreau", email: "lucas.moreau@email.com", avatar: "LM" },
]

export const initialTasks = [
  {
    id: 1,
    title: "Refaire la page d'accueil",
    description: "Moderniser le design de la page d'accueil avec les nouvelles guidelines",
    status: "en_cours",
    priority: "haute",
    employeeId: 1,
    dueDate: "2026-03-20",
    createdAt: "2026-03-01",
    comments: [
      { id: 1, author: "Marie Martin", text: "Les mockups sont en attente de validation", createdAt: "2026-03-10" }
    ],
    links: [
      { id: 1, title: "Maquette Figma", url: "https://figma.com/example" }
    ],
    maquette: true
  },
  {
    id: 2,
    title: "Corriger le bug de connexion",
    description: "Les utilisateurs ne peuvent pas se connecter via Google OAuth",
    status: "a_valider",
    priority: "haute",
    employeeId: 2,
    dueDate: "2026-03-15",
    createdAt: "2026-03-05",
    comments: [
      { id: 2, author: "Pierre Durant", text: "Problème identifié sur le token JWT", createdAt: "2026-03-12" }
    ],
    links: [],
    maquette: false
  },
  {
    id: 3,
    title: "Implémenter le paiement Stripe",
    description: "Ajouter le module de paiement Stripe pour les abonnements",
    status: "a_faire",
    priority: "moyenne",
    employeeId: 3,
    dueDate: "2026-04-01",
    createdAt: "2026-03-08",
    comments: [],
    links: [
      { id: 2, title: "Documentation Stripe", url: "https://stripe.com/docs" }
    ],
    maquette: false
  },
  {
    id: 4,
    title: "Mise à jour des CGU",
    description: "Intégrer les nouvelles mentions légales",
    status: "termine",
    priority: "basse",
    employeeId: 4,
    dueDate: "2026-03-10",
    createdAt: "2026-02-20",
    comments: [
      { id: 3, author: "Jean Dupont", text: "Validé par le juridique", createdAt: "2026-03-09" }
    ],
    links: [],
    maquette: false
  },
  {
    id: 5,
    title: "Optimiser les images",
    description: "Compresser les images du site pour améliorer les performances",
    status: "en_cours",
    priority: "moyenne",
    employeeId: 5,
    dueDate: "2026-03-25",
    createdAt: "2026-03-12",
    comments: [],
    links: [],
    maquette: false
  },
  {
    id: 6,
    title: "Refonte dashboard admin",
    description: "Créer un nouveau tableau de bord administrateur",
    status: "a_faire",
    priority: "haute",
    employeeId: 1,
    dueDate: "2026-04-15",
    createdAt: "2026-03-14",
    comments: [],
    links: [
      { id: 3, title: "Brief client", url: "https://docs.google.com/example" }
    ],
    maquette: true
  },
  {
    id: 7,
    title: "Tests unitaires API",
    description: "Écrire les tests unitaires pour les endpoints users",
    status: "a_valider",
    priority: "basse",
    employeeId: 2,
    dueDate: "2026-03-18",
    createdAt: "2026-03-11",
    comments: [
      { id: 4, author: "Sophie Bernard", text: "85% de coverage atteint", createdAt: "2026-03-16" }
    ],
    links: [],
    maquette: false
  },
  {
    id: 8,
    title: "Migration vers React 19",
    description: "Mettre à jour l'application vers React 19",
    status: "termine",
    priority: "moyenne",
    employeeId: 3,
    dueDate: "2026-03-01",
    createdAt: "2026-02-15",
    comments: [],
    links: [],
    maquette: false
  }
]

export const initialEvents = [
  {
    id: 1,
    title: "Conférence Tech 2026",
    description: "La plus grande conférence technologique de l'année",
    date: "2026-04-15",
    time: "09:00",
    postalCode: "75001",
    city: "Paris",
    isPaid: true,
    price: 150,
    audience: "professionnels",
    category: "technologie",
    image: "https://picsum.photos/seed/event1/400/300",
    likes: 234
  },
  {
    id: 2,
    title: "Atelier Javascript",
    description: "Apprenez les bases du JavaScript moderne",
    date: "2026-03-20",
    time: "14:00",
    postalCode: "69002",
    city: "Lyon",
    isPaid: false,
    price: 0,
    audience: "tous",
    category: "formation",
    image: "https://picsum.photos/seed/event2/400/300",
    likes: 89
  },
  {
    id: 3,
    title: "Networking Startup",
    description: "Rencontrez des entrepreneurs et investisseurs",
    date: "2026-04-05",
    time: "18:00",
    postalCode: "33000",
    city: "Bordeaux",
    isPaid: true,
    price: 25,
    audience: "professionnels",
    category: "business",
    image: "https://picsum.photos/seed/event3/400/300",
    likes: 156
  },
  {
    id: 4,
    title: "Festival Musique",
    description: "3 jours de musique live avec les meilleurs artistes",
    date: "2026-06-15",
    time: "20:00",
    postalCode: "13002",
    city: "Marseille",
    isPaid: true,
    price: 89,
    audience: "tous",
    category: "culture",
    image: "https://picsum.photos/seed/event4/400/300",
    likes: 567
  },
  {
    id: 5,
    title: "Hackathon Digital",
    description: "48h pour créer le projet digital de demain",
    date: "2026-05-10",
    time: "09:00",
    postalCode: "44000",
    city: "Nantes",
    isPaid: false,
    price: 0,
    audience: "professionnels",
    category: "technologie",
    image: "https://picsum.photos/seed/event5/400/300",
    likes: 312
  },
  {
    id: 6,
    title: "Salon Emploi",
    description: "Venez rencontrer les recruteurs de la région",
    date: "2026-04-20",
    time: "10:00",
    postalCode: "59000",
    city: "Lille",
    isPaid: false,
    price: 0,
    audience: "tous",
    category: "business",
    image: "https://picsum.photos/seed/event6/400/300",
    likes: 198
  },
  {
    id: 7,
    title: "Concert Jazz",
    description: "Soirée jazz avec le quartet Martin",
    date: "2026-03-25",
    time: "21:00",
    postalCode: "06000",
    city: "Nice",
    isPaid: true,
    price: 45,
    audience: "tous",
    category: "culture",
    image: "https://picsum.photos/seed/event7/400/300",
    likes: 87
  },
  {
    id: 8,
    title: "Formation React Avancé",
    description: "Maîtrisez les hooks et le state management",
    date: "2026-04-08",
    time: "09:30",
    postalCode: "75002",
    city: "Paris",
    isPaid: true,
    price: 299,
    audience: "professionnels",
    category: "formation",
    image: "https://picsum.photos/seed/event8/400/300",
    likes: 145
  },
  {
    id: 9,
    title: "Marathon de Paris",
    description: "Participez au marathon annuel de Paris",
    date: "2026-04-12",
    time: "07:00",
    postalCode: "75001",
    city: "Paris",
    isPaid: true,
    price: 120,
    audience: "tous",
    category: "sport",
    image: "https://picsum.photos/seed/event9/400/300",
    likes: 892
  },
  {
    id: 10,
    title: "Expo Art Moderne",
    description: "Découvrez les œuvres des grands maîtres modernes",
    date: "2026-05-01",
    time: "10:00",
    postalCode: "75004",
    city: "Paris",
    isPaid: true,
    price: 18,
    audience: "tous",
    category: "culture",
    image: "https://picsum.photos/seed/event10/400/300",
    likes: 234
  },
  {
    id: 11,
    title: "Meetup IA",
    description: "Discussion sur les dernières avancées en Intelligence Artificielle",
    date: "2026-04-18",
    time: "19:00",
    postalCode: "31000",
    city: "Toulouse",
    isPaid: false,
    price: 0,
    audience: "professionnels",
    category: "technologie",
    image: "https://picsum.photos/seed/event11/400/300",
    likes: 178
  },
  {
    id: 12,
    title: "Marché de Noël",
    description: "Le traditionnel marché de Noël de la ville",
    date: "2026-12-15",
    time: "14:00",
    postalCode: "67000",
    city: "Strasbourg",
    isPaid: false,
    price: 0,
    audience: "tous",
    category: "culture",
    image: "https://picsum.photos/seed/event12/400/300",
    likes: 445
  }
]
