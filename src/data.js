// ─────────────────────────────────────────────
//  CONTENU DU PORTFOLIO, EN FRANÇAIS ET EN ANGLAIS
//  (aligné sur le CV du 15/12/2026)
//  Pour modifier un texte, changez-le dans les deux langues.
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

const fr = {
  meta: { title: "Mor Talla | Ingénieur Logiciel Full Stack" },
  ui: {
    skip: "Aller au contenu",
    mainNav: "Navigation principale",
    backTop: "Retour en haut",
    menu: "Menu",
    lang: "EN",
    langLabel: "Read in English",
    chip: "Ouvert à un CDI · Ingénieur logiciel / Architecte solution junior",
    seeProjects: "Voir mes projets",
    downloadCv: "Télécharger le CV",
    contactMe: "Me contacter",
    portraitAlt: "Portrait de Mor Talla",
    badges: ["Basé à Paris", "Télécom Paris · MS", "{ event-driven }"],
    scrollHint: "Défiler vers le profil",
    recentTitle: "Projets récents, en ligne",
    academicTitle: "Projets d'école",
    visitSite: "Voir le site",
    seePrototype: "Voir le prototype",
    otherProjects: "Autres projets",
    inProgress: "En cours",
    contactSub: "Disponible pour un CDI d'ingénieur logiciel ou d'architecte solution junior. Je réponds rapidement.",
    copy: "Copier",
    copied: "Copié",
    copyLabel: "Copier l'adresse e-mail",
    cvPdf: "CV (PDF)",
    footer: "Ingénieur Logiciel Full Stack · Paris",
    backTopBtn: "Retour en haut ↑",
  },
  nav: {
    hero: "Accueil", about: "Profil", expertise: "Expertise", experience: "Expériences",
    projects: "Projets", skills: "Stack", education: "Formation", contact: "Contact",
  },
  heads: {
    about: ["01", "Profil", "Ingénieur logiciel, orienté architecture."],
    expertise: ["02", "Expertise", "Ce que je fais."],
    experience: ["03", "Expériences", "Parcours professionnel."],
    projects: ["04", "Projets", "Réalisations."],
    skills: ["05", "Stack", "Stack technique."],
    education: ["06", "Formation", "Formation."],
    contact: ["07", "Contact"],
  },
  contactTitle: ["Me", "contacter."],
  about: [
    "Ingénieur diplômé de l'**ESIGELEC**, j'ai passé 2025 et 2026 chez **SLB** sur la supervision temps réel d'outils industriels : pipelines d'alarmes en **C#** et **Python**, **microservices** qui communiquent via **RabbitMQ** et **gRPC**, services conteneurisés et testés.",
    "Mon Mastère Spécialisé à **Télécom Paris** m'a donné la vue d'ensemble : **urbanisation du SI**, TOGAF, ArchiMate, **gouvernance** et **cloud**. Je fais le lien entre le terrain technique et les décisions d'architecture, et je documente ces décisions en **ADR**.",
    "En parallèle, je réalise en **freelance**, sous le nom **MT INNOV**, des sites et des applications pour des clients en France et au Sénégal.",
  ],
  terminal: [
    ["role", "Ingénieur Logiciel Full Stack"],
    ["last_company", "Schlumberger (SLB) · 2025–2026"],
    ["education", ["MS Architecte SI · Télécom Paris", "Ingénieur · ESIGELEC"]],
    ["focus", "[backend, event-driven, iot, archi]"],
    ["messaging", "RabbitMQ · gRPC · REST"],
    ["deploy", "Docker · Kubernetes"],
    ["freelance", "MT INNOV"],
  ],
  roles: [
    "Ingénieur Logiciel Full Stack",
    "Backend distribué & événementiel",
    "Architecte Solution junior",
    "Systèmes IoT & industriels temps réel",
  ],
  assets: [
    { label: "Anglais B2", value: "TOEIC 855" },
    { label: "IA générative", value: "Formation Claude · Anthropic Academy" },
  ],
  location: "Paris, France",
  pillars: [
    {
      id: "backend", icon: "flow", accent: "#6366f1",
      title: "Backend distribué & événementiel",
      text: "Pipelines d'événements, microservices qui communiquent via RabbitMQ et gRPC, flux asynchrones avec RxPy. Je construis des services qui tiennent en production.",
    },
    {
      id: "web", icon: "code", accent: "#22c55e",
      title: "Applications web full stack",
      text: "Du front au back, je livre des applications web complètes : interfaces React, Vue.js ou Next.js, API Node.js ou Spring Boot, base de données, paiement, tests de bout en bout et mise en ligne. Trois sites clients sont aujourd'hui en production.",
    },
    {
      id: "archi", icon: "layers", accent: "#8b5cf6",
      title: "Architecture d'entreprise & solution",
      text: "Cartographie SI, arbitrages argumentés et décisions tracées en ADR. Je relie la vision métier aux choix techniques avec TOGAF, ArchiMate et BPMN.",
    },
    {
      id: "iot", icon: "chip", accent: "#06b6d4",
      title: "IoT & systèmes industriels temps réel",
      text: "Des trames binaires LoRaWAN au bus CAN, je transforme des données matérielles en informations fiables, supervisées et exploitables.",
    },
  ],
  experiences: [
    {
      company: "Schlumberger (SLB)",
      period: "Févr. 2025 — Nov. 2026",
      location: "Paris",
      roles: [
        {
          role: "Architecte logiciel · thèse professionnelle",
          period: "Juil. 2026 — Nov. 2026",
          tasks: [
            "Conception d'une **architecture** permettant de tester en laboratoire des outils de mesure de fond de puits **sans la chaîne de télémétrie physique**, coûteuse et difficile à mobiliser",
            "**Arbitrage documenté** (5 dossiers de décision, **ADR**) : adapter la plateforme d'acquisition existante plutôt que la reconstruire, pour limiter coûts et risques",
            "Principe : **étendre sans toucher au code partagé**, en exploitant les mécanismes natifs de la plateforme",
            "**3 composants** développés et intégrés, **validation en laboratoire** avec un vrai outil de mesure",
          ],
          tags: ["Architecture logicielle", "ADR", "C#", "C++", "Bus CAN"],
        },
        {
          role: "Ingénieur Logiciel Full Stack",
          period: "Sept. 2025 — Nov. 2026 · alternance",
          tasks: [
            "Développement et migration de **systèmes d'alarmes temps réel** en **C#** et **Python** pour le monitoring de **7+ outils logiciels internes**",
            "Conception de l'**architecture événementielle** du pipeline d'alarmes avec **RabbitMQ** pour la communication inter-microservices",
            "**Tests unitaires et d'interfaces** (Neotest), conteneurisation et déploiement des services avec **Docker**",
            "Environnement **Agile SCRUM**, sprints pilotés sur **Azure DevOps**",
          ],
          tags: ["C#", "Python", "RabbitMQ", "Docker", "Neotest", "Azure DevOps"],
        },
        {
          role: "Ingénieur Backend, stage de fin d'études",
          period: "Févr. 2025 — Sept. 2025",
          tasks: [
            "Développement backend en **Python** et **C#** pour des outils logiciels internes",
            "Intégration complète d'un **protocole gRPC** dans le framework Python interne : authentification, flux asynchrones, métadonnées de canaux",
            "Communication **inter-microservices** via RabbitMQ, déploiement **Docker / Kubernetes**, analyse de code **SonarQube**",
          ],
          tags: ["Python", "C#", "gRPC", "RabbitMQ", "Kubernetes", "SonarQube"],
        },
      ],
    },
    {
      company: "Actility SA",
      period: "Avr. 2024 — Août 2024",
      location: "Paris",
      roles: [
        {
          role: "Développeur Full-Stack, stage",
          tasks: [
            "Développement de **drivers et device profiles IoT (LoRaWAN)** : conversion de trames binaires/hexadécimales en **JSON** pour **10+ types d'objets connectés**",
            "**Mapping technique** en JavaScript (format Actility / ontologie) pour standardiser les mesures",
            "Amélioration d'un site web en **Vue.js** et **Java / Spring Boot**",
          ],
          tags: ["JavaScript", "LoRaWAN", "Vue.js", "Java", "Spring Boot"],
        },
      ],
    },
  ],
  recentProjects: [
    {
      title: "MT INNOV",
      role: "Site vitrine & outils IA",
      type: "Freelance · France & Sénégal",
      image: "/media/mt-innov.webp",
      accent: "#8b5cf6",
      link: "https://mt-innov.vercel.app/",
      tasks: [
        "Mon activité freelance : **sites web, applications et outils d'IA** pour des entreprises en France et au Sénégal",
        "Site **bilingue** en **Next.js 16**, React 19, TypeScript et Tailwind CSS",
        "**Defar**, un générateur de fiche de marque propulsé par l'**API Claude**, prise de rendez-vous intégrée et carte interactive",
      ],
      tags: ["Next.js", "React", "TypeScript", "Tailwind", "API Claude"],
    },
    {
      title: "Objectif-Emploi",
      role: "Développement full stack",
      type: "Client · Dakar · 2026",
      image: "/media/objectif-emploi.webp",
      accent: "#22c55e",
      link: "https://snobjectifemploi.com/",
      tasks: [
        "Site de vente, de **réservation** et de suivi pour un service d'accompagnement à l'emploi : formation CV & ATS, préparation à l'entretien, accompagnement de 3 mois",
        "Places disponibles en temps réel, paiement par **Wave**, **Orange Money** ou virement, **billet PDF avec QR code** et espace participant",
        "Tableau de bord organisateur, rappels automatiques par e-mail, **175 tests de bout en bout**, en-têtes de sécurité et limitation de débit",
      ],
      tags: ["Node.js", "Express", "SQLite", "PDFKit", "Docker"],
    },
    {
      title: "Talent Map",
      role: "Site événement & plateforme d'évaluation",
      type: "HR Univers Lead · Dakar · 2026",
      image: "/media/talentmap.webp",
      accent: "#f97316",
      link: "https://talentmap.sn/",
      tasks: [
        "Journée d'orientation et de recrutement qui a réuni **85 chercheurs d'emploi** à Dakar le **28 novembre 2026**",
        "**Site de l'événement** : programme, compte à rebours, formulaires évaluateurs et partenaires, thème clair et sombre",
        "**Plateforme d'assessment** : notation des candidats en binôme, publication des feedbacks, tests de sécurité et de résilience réseau",
      ],
      tags: ["HTML/CSS/JS", "Node.js", "Express", "SQLite"],
    },
  ],
  featuredProjects: [
    {
      title: "API de messagerie sécurisée & interface web",
      role: "Full Stack",
      type: "Projet ingénieur",
      visual: "messaging",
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
  ],
  otherProjects: [
    {
      title: "SaaS Commerce Sénégal",
      type: "Personnel",
      text: "Stock, ventes et dettes clients pour les commerçants indépendants, avec une vitrine en ligne par boutique. Application mobile hors ligne d'abord.",
      tags: ["React Native", "NestJS", "TypeScript"],
      accent: "#f59e0b",
      inProgress: true,
    },
    {
      title: "Cyber Governance Dashboard",
      type: "Personnel",
      text: "Suivi de la posture cybersécurité aligné sur NIST CSF / NIS2, avec génération de rapports d'audit.",
      tags: ["React", "Python", "NIS2"],
      accent: "#8b5cf6",
      inProgress: true,
    },
  ],
  skillGroups: [
    { name: "Backend", color: "#6366f1", items: ["Java", "Spring Boot", "C#", "ASP.NET / .NET", "Python", "Node.js", "Express", "API REST", "gRPC", "RabbitMQ", "Kafka (en apprentissage)", "Microservices", "Hibernate", "JUnit5"] },
    { name: "Frontend", color: "#8b5cf6", items: ["React", "Next.js", "Vue.js", "TypeScript", "JavaScript", "HTML/CSS"] },
    { name: "Cloud & DevOps", color: "#06b6d4", items: ["Docker", "Kubernetes", "Azure DevOps", "CI/CD", "Git", "SonarQube"] },
    { name: "Données & Architecture", color: "#22c55e", items: ["PostgreSQL", "MySQL", "Oracle", "PL/SQL", "MongoDB", "TOGAF", "ArchiMate", "BPMN", "UML", "ADR"] },
  ],
  education: [
    {
      period: "Oct. 2025 — Nov. 2026",
      school: "Télécom Paris",
      degree: "Mastère Spécialisé",
      specialty: "Architecte des Systèmes d'Information",
      accent: "#6366f1",
      logo: "TP",
      items: [
        "Architecture d'entreprise & urbanisation du SI, design de solutions *as a Service*, gouvernance SI",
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
  ],
};

const en = {
  meta: { title: "Mor Talla | Full Stack Software Engineer" },
  ui: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    backTop: "Back to top",
    menu: "Menu",
    lang: "FR",
    langLabel: "Lire en français",
    chip: "Open to a permanent role · Software engineer / Junior solution architect",
    seeProjects: "See my work",
    downloadCv: "Download resume",
    contactMe: "Get in touch",
    portraitAlt: "Portrait of Mor Talla",
    badges: ["Based in Paris", "Télécom Paris · MS", "{ event-driven }"],
    scrollHint: "Scroll to profile",
    recentTitle: "Recent projects, live",
    academicTitle: "School projects",
    visitSite: "Visit the site",
    seePrototype: "See the prototype",
    otherProjects: "Other projects",
    inProgress: "In progress",
    contactSub: "Open to a permanent position as a software engineer or junior solution architect. I reply quickly.",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy email address",
    cvPdf: "Resume (PDF, French)",
    footer: "Full Stack Software Engineer · Paris",
    backTopBtn: "Back to top ↑",
  },
  nav: {
    hero: "Home", about: "Profile", expertise: "Expertise", experience: "Experience",
    projects: "Work", skills: "Stack", education: "Education", contact: "Contact",
  },
  heads: {
    about: ["01", "Profile", "Software engineer with an architecture focus."],
    expertise: ["02", "Expertise", "What I do."],
    experience: ["03", "Experience", "Experience."],
    projects: ["04", "Work", "Selected work."],
    skills: ["05", "Stack", "Tech stack."],
    education: ["06", "Education", "Education."],
    contact: ["07", "Contact"],
  },
  contactTitle: ["Get in", "touch."],
  about: [
    "An engineering graduate from **ESIGELEC**, I spent 2025 and 2026 at **SLB** on real-time monitoring of industrial tools: alarm pipelines in **C#** and **Python**, **microservices** talking over **RabbitMQ** and **gRPC**, containerised and tested services.",
    "My specialised master's at **Télécom Paris** gave me the big picture: **IS urbanisation**, TOGAF, ArchiMate, **governance** and **cloud**. I bridge hands-on engineering and architecture decisions, and I document those decisions as **ADRs**.",
    "On the side, I build websites and applications as a **freelancer**, under the name **MT INNOV**, for clients in France and Senegal.",
  ],
  terminal: [
    ["role", "Full Stack Software Engineer"],
    ["last_company", "Schlumberger (SLB) · 2025–2026"],
    ["education", ["MS IS Architect · Télécom Paris", "MSc Engineering · ESIGELEC"]],
    ["focus", "[backend, event-driven, iot, archi]"],
    ["messaging", "RabbitMQ · gRPC · REST"],
    ["deploy", "Docker · Kubernetes"],
    ["freelance", "MT INNOV"],
  ],
  roles: [
    "Full Stack Software Engineer",
    "Distributed & event-driven backend",
    "Junior Solution Architect",
    "Real-time IoT & industrial systems",
  ],
  assets: [
    { label: "English B2", value: "TOEIC 855" },
    { label: "Generative AI", value: "Claude training · Anthropic Academy" },
  ],
  location: "Paris, France",
  pillars: [
    {
      id: "backend", icon: "flow", accent: "#6366f1",
      title: "Distributed & event-driven backend",
      text: "Event pipelines, microservices communicating over RabbitMQ and gRPC, async streams with RxPy. I build services that hold up in production.",
    },
    {
      id: "web", icon: "code", accent: "#22c55e",
      title: "Full stack web applications",
      text: "From front end to back end, I ship complete web applications: React, Vue.js or Next.js interfaces, Node.js or Spring Boot APIs, databases, payments, end-to-end tests and deployment. Three client sites are live in production today.",
    },
    {
      id: "archi", icon: "layers", accent: "#8b5cf6",
      title: "Enterprise & solution architecture",
      text: "IS mapping, reasoned trade-offs and decisions recorded as ADRs. I connect business goals to technical choices with TOGAF, ArchiMate and BPMN.",
    },
    {
      id: "iot", icon: "chip", accent: "#06b6d4",
      title: "Real-time IoT & industrial systems",
      text: "From LoRaWAN binary frames to the CAN bus, I turn hardware data into reliable, monitored and usable information.",
    },
  ],
  experiences: [
    {
      company: "Schlumberger (SLB)",
      period: "Feb 2025 — Nov 2026",
      location: "Paris",
      roles: [
        {
          role: "Software Architect · professional thesis",
          period: "Jul 2026 — Nov 2026",
          tasks: [
            "Designed an **architecture** to test downhole measurement tools in the lab **without the physical telemetry chain**, which is costly and hard to mobilise",
            "**Documented trade-off** (5 decision records, **ADRs**): adapt the existing acquisition platform rather than rebuild it, to limit cost and risk",
            "Principle: **extend without touching shared code**, using the platform's native mechanisms",
            "**3 components** built and integrated, **lab validation** with a real measurement tool",
          ],
          tags: ["Software architecture", "ADR", "C#", "C++", "CAN bus"],
        },
        {
          role: "Full Stack Software Engineer",
          period: "Sep 2025 — Nov 2026 · apprenticeship",
          tasks: [
            "Built and migrated **real-time alarm systems** in **C#** and **Python** monitoring **7+ internal software tools**",
            "Designed the **event-driven architecture** of the alarm pipeline with **RabbitMQ** for inter-service communication",
            "**Unit and interface tests** (Neotest), containerisation and deployment with **Docker**",
            "**Agile SCRUM** team, sprints run on **Azure DevOps**",
          ],
          tags: ["C#", "Python", "RabbitMQ", "Docker", "Neotest", "Azure DevOps"],
        },
        {
          role: "Backend Engineer, graduate internship",
          period: "Feb 2025 — Sep 2025",
          tasks: [
            "Backend development in **Python** and **C#** for internal software tools",
            "End-to-end integration of a **gRPC protocol** into the internal Python framework: authentication, async streams, channel metadata",
            "**Inter-service** communication over RabbitMQ, **Docker / Kubernetes** deployment, **SonarQube** code analysis",
          ],
          tags: ["Python", "C#", "gRPC", "RabbitMQ", "Kubernetes", "SonarQube"],
        },
      ],
    },
    {
      company: "Actility SA",
      period: "Apr 2024 — Aug 2024",
      location: "Paris",
      roles: [
        {
          role: "Full Stack Developer, internship",
          tasks: [
            "Built **IoT drivers and device profiles (LoRaWAN)**: converting binary/hexadecimal frames to **JSON** for **10+ device types**",
            "**Data mapping** in JavaScript (Actility format / ontology) to standardise measurements",
            "Improvements to a website in **Vue.js** and **Java / Spring Boot**",
          ],
          tags: ["JavaScript", "LoRaWAN", "Vue.js", "Java", "Spring Boot"],
        },
      ],
    },
  ],
  recentProjects: [
    {
      title: "MT INNOV",
      role: "Showcase site & AI tools",
      type: "Freelance · France & Senegal",
      image: "/media/mt-innov.webp",
      accent: "#8b5cf6",
      link: "https://mt-innov.vercel.app/",
      tasks: [
        "My freelance practice: **websites, applications and AI tools** for businesses in France and Senegal",
        "**Bilingual** site in **Next.js 16**, React 19, TypeScript and Tailwind CSS",
        "**Defar**, a brand sheet generator powered by the **Claude API**, built-in booking and an interactive map",
      ],
      tags: ["Next.js", "React", "TypeScript", "Tailwind", "Claude API"],
    },
    {
      title: "Objectif-Emploi",
      role: "Full stack development",
      type: "Client · Dakar · 2026",
      image: "/media/objectif-emploi.webp",
      accent: "#22c55e",
      link: "https://snobjectifemploi.com/",
      tasks: [
        "Sales, **booking** and follow-up site for a career coaching service: CV & ATS training, interview preparation, 3-month programme",
        "Live seat availability, payment by **Wave**, **Orange Money** or bank transfer, **PDF ticket with QR code** and participant area",
        "Organiser dashboard, automatic email reminders, **175 end-to-end tests**, security headers and rate limiting",
      ],
      tags: ["Node.js", "Express", "SQLite", "PDFKit", "Docker"],
    },
    {
      title: "Talent Map",
      role: "Event site & assessment platform",
      type: "HR Univers Lead · Dakar · 2026",
      image: "/media/talentmap.webp",
      accent: "#f97316",
      link: "https://talentmap.sn/",
      tasks: [
        "Career guidance and recruitment day that brought together **85 job seekers** in Dakar on **28 November 2026**",
        "**Event website**: programme, countdown, assessor and partner forms, light and dark themes",
        "**Assessment platform**: candidates graded in pairs, feedback publishing, security and network resilience tests",
      ],
      tags: ["HTML/CSS/JS", "Node.js", "Express", "SQLite"],
    },
  ],
  featuredProjects: [
    {
      title: "Secure messaging API & web interface",
      role: "Full Stack",
      type: "Engineering project",
      visual: "messaging",
      accent: "#8b5cf6",
      tasks: [
        "Secure communication platform for the **education** and **healthcare** sectors",
        "**Java / Spring Boot REST API**: messages, users and access rights",
        "**React.js** interface backed by **MongoDB**, strong **2FA** authentication and encrypted communications",
      ],
      tags: ["Java", "Spring Boot", "React", "MongoDB", "2FA"],
    },
    {
      title: "ArchiPolicy: decentralised policies for data spaces",
      role: "Architect",
      type: "Capstone project · Télécom Paris",
      image: "/media/project-dataspace.webp",
      accent: "#6366f1",
      link: "https://archipolicy-prototype.vercel.app/",
      tasks: [
        "**Decentralised governance** architecture for data spaces following the **Gaia-X** standards",
        "**PDP / PEP** decision engine, NORMAL / EMERGENCY context-aware policies evaluated with **OPA / Rego**",
        "Decentralised identities (**DID / Verifiable Credentials**) and usage rules in **ODRL**",
      ],
      tags: ["Gaia-X", "PDP/PEP", "DID / VC", "ODRL", "OPA/Rego"],
    },
  ],
  otherProjects: [
    {
      title: "SaaS Commerce Sénégal",
      type: "Personal",
      text: "Stock, sales and customer credit for independent shopkeepers, with an online storefront per shop. Offline-first mobile app.",
      tags: ["React Native", "NestJS", "TypeScript"],
      accent: "#f59e0b",
      inProgress: true,
    },
    {
      title: "Cyber Governance Dashboard",
      type: "Personal",
      text: "Cybersecurity posture tracking aligned with NIST CSF / NIS2, with audit report generation.",
      tags: ["React", "Python", "NIS2"],
      accent: "#8b5cf6",
      inProgress: true,
    },
  ],
  skillGroups: [
    { name: "Backend", color: "#6366f1", items: ["Java", "Spring Boot", "C#", "ASP.NET / .NET", "Python", "Node.js", "Express", "REST APIs", "gRPC", "RabbitMQ", "Kafka (learning)", "Microservices", "Hibernate", "JUnit5"] },
    { name: "Frontend", color: "#8b5cf6", items: ["React", "Next.js", "Vue.js", "TypeScript", "JavaScript", "HTML/CSS"] },
    { name: "Cloud & DevOps", color: "#06b6d4", items: ["Docker", "Kubernetes", "Azure DevOps", "CI/CD", "Git", "SonarQube"] },
    { name: "Data & Architecture", color: "#22c55e", items: ["PostgreSQL", "MySQL", "Oracle", "PL/SQL", "MongoDB", "TOGAF", "ArchiMate", "BPMN", "UML", "ADR"] },
  ],
  education: [
    {
      period: "Oct 2025 — Nov 2026",
      school: "Télécom Paris",
      degree: "Specialised Master's",
      specialty: "Information Systems Architect",
      accent: "#6366f1",
      logo: "TP",
      items: [
        "Enterprise architecture & IS urbanisation, *as-a-Service* solution design, IT governance",
        "Cloud, network virtualisation, cybersecurity, Big Data & AI, IoT",
      ],
    },
    {
      period: "Sep 2022 — Sep 2025",
      school: "ESIGELEC Rouen",
      degree: "Master's Degree in Engineering",
      specialty: "Digital Services Engineering",
      accent: "#06b6d4",
      logo: "ES",
      items: [
        "Design and development of user-centred desktop, web and mobile applications",
        "Application security and deployment automation (CI/CD)",
      ],
    },
  ],
};

export const CONTENT = { fr, en };
