import { ExperienceItem, Project, SocialLink } from './types';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Smartphone,
  Layout,
  Server,
  Database,
  Terminal,
  Cpu,
  Globe
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Zakaria Derkaoui",
  role: "Développeur Front-end & Full Stack Junior",
  location: "Rabat, Morocco",
  email: "zakariadrk00@gmail.com",
  phone: "+212 701271002",
  bio: "Développeur fullstack de 24 ans, passionné par le web et les technologies IT. Maîtrise HTML, CSS, JavaScript, Tailwind CSS, Angular avec TypeScript, Spring Boot et MySQL. Certifié en IA, développement front-end et fondations technologiques. Technicien réseaux spécialisé avec expérience en administration d’équipements réseau, configuration de routeurs et switches.",
  aboutLong: "Je m'appelle Zakaria Derkaoui. Fort d'une double compétence en Réseaux Informatiques et en Développement Full Stack (Bootcamp Intensif Orange Digital Center & ALX), je combine rigueur technique et créativité. Je maîtrise l'écosystème JavaScript (React, Angular, TypeScript) ainsi que Java/Spring Boot. Passionné par l'IA et l'expérience utilisateur, je cherche à créer des solutions web impactantes.",
};

export const SKILLS = {
  frontend: [
    "HTML5 & CSS3",
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Angular",
    "Tailwind CSS",
    "Responsive Design"
  ],
  backend: [
    "Java",
    "Spring Boot",
    "JEE",
    "MySQL",
    "REST APIs"
  ],
  tools: [
    "Git & GitHub",
    "Postman",
    "VS Code",
    "Scrum / Agile",
    "Figma (Bases)"
  ],
  network: [
    "Cisco Packet Tracer",
    "Configuration Switch/Routeur",
    "TCP/IP & UDP",
    "Dépannage Réseau"
  ]
};

export const EXPERIENCE: ExperienceItem[] = [
  // Work Experience
  {
    id: "exp-1",
    role: "Développeur Fullstack Junior (Bootcamp Intensif)",
    company: "Orange Digital Center",
    period: "Février 2025 - Juin 2025",
    description: [
      "Formation pratique intensive sur Angular, TypeScript, Spring Boot et JEE.",
      "Réalisation de projets web complets en individuel et en mode Agile (Scrum).",
      "Développement d'API REST sécurisées et intégration front-end responsive.",
      "Collaboration via Git et GitHub."
    ],
    type: "work"
  },
  {
    id: "exp-2",
    role: "Stagiaire Technicien Réseaux",
    company: "Hôtel Farah (Rabat)",
    period: "Août 2022 - Janvier 2023",
    description: [
      "Administration et configuration des équipements Cisco (Switchs, Routeurs).",
      "Maintenance du réseau LAN et support technique utilisateurs.",
      "Résolution de pannes matérielles et logicielles."
    ],
    type: "work"
  },

  // Education & Certifications (Ordered: Bac -> Technicien -> ALX -> Certifs -> Formation IA)
  {
    id: "edu-bac",
    role: "Baccalauréat en Sciences Physiques",
    company: "École Allal El Fassi – Rabat",
    period: "Juin 2018 – Juillet 2019",
    description: [
      "Spécialisation en physique et mathématiques."
    ],
    type: "education"
  },
  {
    id: "edu-tech",
    role: "Technicien Spécialisé en Réseaux Informatiques",
    company: "OFPPT Hay Riad",
    period: "Septembre 2019 - Octobre 2021",
    description: [
      "Administration réseaux, sécurité, Windows Server, Linux.",
      "Obtention des certificats CCNA 1-4."
    ],
    type: "education"
  },
  {
    id: "edu-alx",
    role: "Software Engineering",
    company: "ALX Morocco (Holberton)",
    period: "Mai 2023 - Octobre 2024",
    description: [
      "Programme intensif : Fondations du développement logiciel.",
      "Focus : HTML, CSS, JavaScript, React, Git, Déploiement.",
      "Projets pratiques et apprentissage par les pairs."
    ],
    type: "education"
  },
  {
    id: "cert-1",
    role: "Certifications IA & Front-end",
    company: "Coursera & Meta / ALX",
    period: "2024 - 2025",
    description: [
      "Meta: HTML/CSS in Depth, Programming with JavaScript, Databases.",
      "ALX: AI Starter Kit, Prompt Engineering, UI Générative."
    ],
    type: "education"
  },
  {
    id: "edu-ia",
    role: "Formation en Intelligence Artificielle",
    company: "INCUBATEUR DIGITAL SOLIDAIRE – Salé",
    period: "Octobre 2025 – Aujourd’hui",
    description: [
      "Formation qualifiante en IA en mode dual, alternant théorie au centre et pratique en entreprise.",
      "Modules suivis : prompt engineering, Python (bases), Power BI, Vipe Coding, Designing AI, automatisation de workflows avec n8n."
    ],
    type: "education"
  },
  ]

export const PROJECTS: Project[] = [
  {
    title: "Nouba-App",
    description: "Une application web de gestion intelligente de files d'attente. Permet aux utilisateurs de prendre un ticket à distance et de suivre leur tour en temps réel.",
    tags: ["Angular", "Spring Boot", "MySQL", "TypeScript"],
    github: "https://github.com/mrzakaria10", // Placeholder based on username
    image: "https://drive.google.com/uc?export=view&id=1rHH1HLkBGoDz8q90D7IRjNTLS3oTAXAl/view"
  },
  {
    title: "Landing Page Mercedes",
    description: "Site vitrine moderne pour présenter des véhicules de luxe. Focus sur le design, les animations CSS et l'expérience utilisateur.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/mrzakaria10",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Portfolio Personnel",
    description: "Conception et développement de ce portfolio pour présenter mes compétences et projets.",
    tags: ["React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/mrzakaria10",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/derkaoui-zakaria", // Inferred from "Derkaoui Zakaria" and standard patterns
    icon: "linkedin"
  },
  {
    platform: "GitHub",
    url: "https://github.com/mrzakaria10",
    icon: "github"
  },
  {
    platform: "Email",
    url: "mailto:zakariadrk00@gmail.com",
    icon: "mail"
  }
];