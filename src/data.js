// ─────────────────────────────────────────────
//  CONTENU DU PORTFOLIO (aligné sur le CV 2026)
// ─────────────────────────────────────────────

export const CV_URL = "/cv-mor-talla.pdf";
export const CV_NAME = "CV_Mor_Talla_2026.pdf";

export const CONTACT = {
  email: "mortalla23102001@gmail.com",
  phone: "+33609113541",
  phoneLabel: "06 09 11 35 41",
  linkedin: "https://www.linkedin.com/in/mor-talla-047893266/",
  github: "https://github.com/mortalla23",
};

export const SECTIONS = ["hero", "about", "expertise", "experience", "projects", "skills", "education", "contact"];

export const NAV_LABELS = {
  hero: "Accueil",
  about: "Profil",
  expertise: "Expertise",
  experience: "Expériences",
  projects: "Projets",
  skills: "Stack",
  education: "Formation",
  contact: "Contact",
};

export const ROLES = [
  "Ingénieur Logiciel Full Stack",
  "Backend distribué & événementiel",
  "Architecte Solution junior",
  "Systèmes IoT & industriels temps réel",
];

export const STATS = [
  { value: 3, suffix: "", label: "expériences chez SLB & Actility" },
  { value: 7, suffix: "+", label: "outils industriels supervisés" },
  { value: 10, suffix: "+", label: "types d'objets IoT intégrés" },
  { value: 855, suffix: "", label: "au TOEIC (anglais B2)" },
];

export const PILLARS = [
  {
    id: "backend",
    title: "Backend distribué & événementiel",
    text: "Pipelines d'événements, microservices qui communiquent via RabbitMQ et gRPC, flux asynchrones avec RxPy. Je construis des services qui tiennent en production.",
    tags: ["C#", "Python", "RabbitMQ", "gRPC", "RxPy"],
    accent: "#6366f1",
    icon: "flow",
  },
  {
    id: "archi",
    title: "Architecture d'entreprise & solution",
    text: "Cartographie SI, arbitrages argumentés et décisions tracées en ADR. Je relie la vision métier aux choix techniques avec TOGAF, ArchiMate et BPMN.",
    tags: ["TOGAF", "ArchiMate", "ADR", "BPMN", "ITIL4"],
    accent: "#8b5cf6",
    icon: "layers",
  },
  {
    id: "iot",
    title: "IoT & systèmes industriels temps réel",
    text: "Des trames binaires LoRaWAN au bus CAN, je transforme des données matérielles en informations fiables, supervisées et exploitables.",
    tags: ["LoRaWAN", "CAN", "TCP/IP", "Docker", "Kubernetes"],
    accent: "#06b6d4",
    icon: "chip",
  },
];

// Les **mots** entre doubles astérisques sont mis en valeur à l'affichage.
export const EXPERIENCES = [
  {
    period: "Sept. 2025 — Aujourd'hui",
    role: "Ingénieur Logiciel Full Stack",
    company: "Schlumberger (SLB)",
    location: "Paris",
    current: true,
    summary: "Supervision temps réel d'outils logiciels industriels dans un environnement distribué.",
    tasks: [
      "Développement et migration de **systèmes d'alarmes temps réel** en **C#** et **Python** pour le monitoring de **7+ outils logiciels internes**",
      "Conception de l'**architecture événementielle** du pipeline d'alarmes avec **RabbitMQ** pour la communication inter-microservices",
      "**Tests unitaires et d'interfaces** (Neotest), conteneurisation et déploiement des services avec **Docker**",
      "Environnement **Agile SCRUM**, sprints pilotés sur **Azure DevOps**",
    ],
    tags: ["C#", "Python", "RabbitMQ", "Docker", "Neotest", "Azure DevOps", "SCRUM"],
  },
  {
    period: "Févr. 2025 — Sept. 2025",
    role: "Ingénieur Backend, stage de fin d'études",
    company: "Schlumberger (SLB)",
    location: "Paris",
    summary: "Outillage backend interne et intégration de protocoles de communication.",
    tasks: [
      "Développement backend en **Python** et **C#** pour des outils logiciels internes",
      "Intégration complète d'un **protocole gRPC** dans le framework Python interne : authentification, flux asynchrones, métadonnées de canaux",
      "Communication **inter-microservices** via RabbitMQ, déploiement **Docker / Kubernetes**, analyse de code **SonarQube**",
    ],
    tags: ["Python", "C#", "gRPC", "RabbitMQ", "Kubernetes", "SonarQube"],
  },
  {
    period: "Avr. 2024 — Août 2024",
    role: "Développeur Full-Stack, stage",
    company: "Actility SA",
    location: "Paris",
    summary: "Plateforme IoT LoRaWAN ThingPark : drivers d'objets connectés et outils web.",
    tasks: [
      "Développement de **drivers et device profiles IoT (LoRaWAN)** : conversion de trames binaires/hexadécimales en **JSON** pour **10+ types d'objets connectés**",
      "**Mapping technique** en JavaScript (format Actility / ontologie) pour standardiser les mesures",
      "Amélioration d'un site web en **Vue.js** et **Java / Spring Boot**",
    ],
    tags: ["JavaScript", "LoRaWAN", "Vue.js", "Java", "Spring Boot", "Docker"],
  },
];

export const FEATURED_PROJECTS = [
  {
    title: "Virtualisation d'un système d'acquisition de données télémétriques industrielles",
    role: "Architecte Solution",
    type: "Thèse professionnelle",
    image: "/media/project-telemetry.webp",
    accent: "#06b6d4",
    tasks: [
      "Analyse des **dépendances logiciel/matériel** puis arbitrage : adapter la plateforme d'acquisition existante plutôt que la reconstruire",
      "Conception et développement en **C# / C++** du squelette logiciel intégré à la plateforme : réception via **bus CAN / liaison série**, gestion de la communication",
      "Choix d'architecture documentés sous forme d'**ADR** (Architecture Decision Records)",
    ],
    tags: ["C#", "C++", "Bus CAN", "Liaison série", "ADR"],
  },
  {
    title: "API de messagerie sécurisée & interface web",
    role: "Full Stack",
    type: "Projet ingénieur",
    image: "/media/project-messaging.webp",
    accent: "#8b5cf6",
    tasks: [
      "Plateforme de communication sécurisée pour les secteurs de l'**éducation** et de la **santé**",
      "**API REST Java / Spring Boot** : messages, utilisateurs et droits d'accès",
      "Interface **React.js** connectée à **MongoDB**, authentification forte **2FA** et chiffrement des communications",
    ],
    tags: ["Java", "Spring Boot", "React", "MongoDB", "2FA"],
  },
  {
    title: "ArchiPolicy : politiques décentralisées pour dataspaces",
    role: "Architecte",
    type: "Projet fil rouge · Télécom Paris",
    image: "/media/project-dataspace.webp",
    accent: "#6366f1",
    link: "https://archipolicy-prototype.vercel.app/",
    tasks: [
      "Architecture de **gouvernance décentralisée** pour dataspaces conforme aux standards **Gaia-X**",
      "Moteur de décision **PDP / PEP**, politiques contextuelles NORMAL / EMERGENCY évaluées avec **OPA / Rego**",
      "Identités décentralisées (**DID / Verifiable Credentials**) et règles d'usage en **ODRL**",
    ],
    tags: ["Gaia-X", "PDP/PEP", "DID / VC", "ODRL", "OPA/Rego"],
  },
];

export const OTHER_PROJECTS = [
  {
    title: "IoT Device Drivers",
    type: "Actility",
    text: "Décodage de payloads binaires LoRaWAN vers un JSON standardisé et mapping ontologique pour la plateforme ThingPark.",
    tags: ["JavaScript", "LoRaWAN", "IoT"],
    accent: "#06b6d4",
  },
  {
    title: "AutoQC, Maxwell Platform",
    type: "SLB",
    text: "Contrôle qualité automatisé de données pétrolières temps réel, avec une architecture événementielle en RxPy et RabbitMQ.",
    tags: ["Python", "RxPy", "RabbitMQ"],
    accent: "#6366f1",
  },
  {
    title: "Cyber Governance Dashboard",
    type: "Personnel",
    text: "Suivi de la posture cybersécurité aligné sur NIST CSF / NIS2, avec génération de rapports d'audit.",
    tags: ["React", "Python", "NIS2"],
    accent: "#f59e0b",
    inProgress: true,
  },
  {
    title: "Auto Doc Generator",
    type: "Personnel",
    text: "Génération de documentation technique à partir de dépôts GitHub : analyse statique du code, export Markdown et HTML.",
    tags: ["Python", "GitHub API", "NLP"],
    accent: "#8b5cf6",
    inProgress: true,
  },
];

export const SKILL_GROUPS = [
  { name: "Langages & Frameworks", color: "#6366f1", items: ["Java", "Python", "C#", "JavaScript", "PHP", "HTML/CSS", "Spring Boot", "ASP.NET / .NET", "React", "Vue.js", "Node.js", "RxPy", "Hibernate", "Maven", "JUnit5"] },
  { name: "DevOps & Infra", color: "#06b6d4", items: ["Docker", "Kubernetes", "Rancher Desktop", "Azure DevOps", "Git", "GitHub", "SonarQube", "Postman"] },
  { name: "Architecture & Gouvernance", color: "#8b5cf6", items: ["TOGAF", "ArchiMate", "BPMN", "UML", "ITIL4", "Urbanisation SI", "Cartographie SI", "QoS"] },
  { name: "Données & Protocoles", color: "#22c55e", items: ["MySQL", "Oracle", "MongoDB", "PL/SQL", "REST", "gRPC", "RabbitMQ", "TCP/IP", "LoRaWAN"] },
  { name: "Méthodologies", color: "#f59e0b", items: ["Agile / SCRUM", "Gestion de projets", "ADR", "Tests & qualité de code"] },
];

export const EDUCATION = [
  {
    period: "Oct. 2025 — Nov. 2026",
    school: "Télécom Paris",
    degree: "Mastère Spécialisé",
    specialty: "Architecte des Systèmes d'Information",
    accent: "#6366f1",
    logo: "TP",
    items: [
      "Architecture d'entreprise & urbanisation SI, design de solutions *as a Service*, gouvernance SI",
      "Cloud, virtualisation réseau, cybersécurité, Big Data & IA, IoT",
    ],
  },
  {
    period: "Sept. 2022 — Sept. 2025",
    school: "ESIGELEC Rouen",
    degree: "Diplôme d'Ingénieur Généraliste",
    specialty: "Ingénierie des Services du Numérique",
    accent: "#06b6d4",
    logo: "ES",
    items: [
      "Conception et développement d'applications desktop, web et mobiles centrées utilisateur",
      "Sécurité des applications et automatisation du déploiement (CI/CD)",
    ],
  },
];

export const ASSETS = [
  { label: "Anglais B2", value: "TOEIC 855" },
  { label: "IA générative", value: "Formation Claude · Anthropic Academy" },
  { label: "Langues", value: "Français · Anglais · Arabe" },
];
