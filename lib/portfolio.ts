export const contact = {
  name: "Sumaira Ghazal",
  email: "sumairaghazal0320@gmail.com",
  phone: "",
  phoneDisplay: "",
  emailLink: "mailto:sumairaghazal0320@gmail.com",
  location: "Mananwala, Sheikhupura, Pakistan",
  github: "https://github.com/sumaira0320",
  linkedin: "https://www.linkedin.com/in/sumaira-ghazal-b05b15407",
};

export const projects = [
  {
    id: "estatehub",
    title: "EstateHub — MERN Real Estate Platform",
    description:
      "Full-stack MERN real estate platform with property listings and quick search by location, type and budget. Live on its own domain at estatehub.site.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    category: "Full Stack",
    image: "/project-cover/estatehub?v=3",
    live: "https://estatehub.site",
    github: "https://github.com/sumaira0320/Estatehub-mern",
    featured: true,
  },
  {
    id: "aura",
    title: "Aura — Django E-Commerce Platform",
    description:
      "CodeAlpha internship project: multi-category demo catalogue with search, sorting, cart, checkout, wishlist, reviews and a Store Manager Dashboard.",
    tech: ["Django", "Python", "JavaScript", "CSS3"],
    category: "Full Stack",
    image: "/project-cover/aura?v=3",
    live: "https://aura-theta-gray.vercel.app",
    github: "https://github.com/sumaira0320/Aura",
    featured: true,
  },
  {
    id: "connecthub",
    title: "ConnectHub — Social Web App",
    description:
      "CodeAlpha internship project: dark-mode social web application with login and registration flows, deployed live on Vercel.",
    tech: ["Django", "Python", "Vercel"],
    category: "Full Stack",
    image: "/project-cover/connecthub?v=3",
    live: "https://connecthub-tan.vercel.app",
    github: "https://github.com/sumaira0320/codealpha_tasks",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Sumaira Ghazal — Personal Portfolio",
    description:
      "This multi-page portfolio website presenting my live projects, services, certificates and blog, deployed on Vercel from GitHub.",
    tech: ["React", "JavaScript", "CSS3", "Vercel"],
    category: "Frontend",
    image: "/project-cover/portfolio?v=3",
    live: "https://sumaira-portfolio-beta.vercel.app",
    github: "https://github.com/sumaira0320/sumaira-portfolio",
    featured: true,
  },
];

export const experience = [
  {
    period: "2026",
    role: "Full Stack Development Intern",
    company: "CodeAlpha",
    description:
      "Built Aura, a Django e-commerce platform with catalogue, cart, checkout and store manager dashboard, and ConnectHub, a dark-mode social web app. Both deployed live on Vercel.",
    tech: ["Django", "Python", "JavaScript", "Vercel"],
  },
  {
    period: "2023 – 2027",
    role: "BS Information Technology Student",
    company: "Baba Guru Nanak University, Nankana Sahib",
    description:
      "7th semester BSIT student with CGPA 3.37/4.00, building full-stack web projects with MERN and Django alongside coursework.",
    tech: ["React", "Node.js", "MongoDB", "Django", "MySQL"],
  },
];

export const certificates = [
  {
    title: "Full Stack Development Internship",
    issuer: "CodeAlpha",
    date: "2026",
    badge: "CODEALPHA",
    color: "#0067b8",
    skills: ["Full Stack", "Django", "Web Development"],
    verifyUrl: "",
  },
  {
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "25 Apr 2025",
    badge: "CISCO",
    color: "#e10098",
    skills: ["Networking", "Packet Tracer"],
    verifyUrl: "",
  },
];

export type ProjectDetail = {
  problem: string;
  solution: string;
  highlights: string[];
  outcome: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
  estatehub: {
    problem:
      "Property buyers need to browse, search and compare listings in one place, while owners need a structured way to present properties with photos and details.",
    solution:
      "A full-stack MERN real estate platform with property listings, quick search by location, type and budget, and a clean frontend/backend separation built on React, Node.js, Express and MongoDB.",
    highlights: [
      "Featured property listings with price, location, beds, baths and area",
      "Quick search by location, property type and maximum budget",
      "REST API backend structure with MongoDB",
      "Deployed live on its own domain, estatehub.site",
    ],
    outcome: "Live at estatehub.site as a complete MERN product, from database structure to deployed frontend.",
  },
  aura: {
    problem:
      "A small online store needs catalogue, search, cart and order management in one place, without a complicated setup.",
    solution:
      "A Django e-commerce platform built as a CodeAlpha internship project: multi-category demo catalogue, live search and sorting, session cart, checkout, wishlist, reviews and a Store Manager Dashboard.",
    highlights: [
      "Five demo categories with featured products and prices",
      "Search, sorting, cart and practice checkout flow",
      "Store Manager Dashboard for products, orders and reviews",
      "Honestly labelled demo catalogue — CodeAlpha student project",
    ],
    outcome: "Live at aura-theta-gray.vercel.app as a working Django store demo.",
  },
  connecthub: {
    problem:
      "Social web apps need clean authentication flows and a modern interface before any feed features can grow.",
    solution:
      "A dark-mode social web application built with Django as a CodeAlpha internship project, with login and registration flows, deployed live on Vercel.",
    highlights: [
      "Dark-mode interface",
      "Login and registration flows",
      "Django backend structure",
      "Deployed live on Vercel",
    ],
    outcome: "Live at connecthub-tan.vercel.app.",
  },
  portfolio: {
    problem:
      "Employers judge a developer by proof: live projects, real certificates, clear skills and an easy way to make contact.",
    solution:
      "This portfolio: a multi-page website with projects, project detail pages, certificates, services, blog, about and contact pages, presenting only real, checkable work.",
    highlights: [
      "Four live projects with detail pages",
      "Certificates and education with honest numbers",
      "Services without invented prices or clients",
      "Email, GitHub and LinkedIn contact in one tap",
    ],
    outcome: "Live at sumaira-portfolio-beta.vercel.app, updated as new work ships.",
  },
};

export const article = {
  title: "Building EstateHub: From Code to a Live Domain",
  description:
    "How EstateHub went from a MERN repository to a live property platform at estatehub.site — listings, search and deployment lessons.",
  url: "/blog/building-estatehub",
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  readMinutes: number;
  externalUrl?: string;
  source?: string;
  cover: string;
  body?: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-estatehub",
    title: "Building EstateHub: From Code to a Live Domain",
    description:
      "How EstateHub went from a MERN repository to a live property platform at estatehub.site — listings, search and deployment lessons.",
    date: "2026-12-28",
    dateLabel: "28 Dec 2026",
    category: "MERN / Deployment",
    readMinutes: 4,
    cover: "/project-cover/estatehub?v=3",
    body: [
      {
        heading: "A project is not finished until it is live",
        paragraphs: [
          "EstateHub started as a MERN repository with a React frontend and a Node.js backend. The turning point was deploying it properly and connecting the estatehub.site domain, so anyone can open the property listings and search without asking me for screenshots.",
        ],
      },
      {
        heading: "What the live site shows",
        paragraphs: [
          "Featured listings with price, location, beds, baths and area, plus quick search by location, property type and maximum budget. Every claim on my portfolio links to the live site, so it can be checked in one click.",
        ],
      },
      {
        heading: "Lesson learned",
        paragraphs: [
          "Deployment is part of development. Checking that a domain actually serves your own project, and that the main pages load, matters as much as writing the code.",
        ],
      },
    ],
  },
  {
    slug: "codealpha-lessons",
    title: "What My CodeAlpha Internship Taught Me",
    description:
      "Aura and ConnectHub: building a Django e-commerce store and a social app, then deploying both live on Vercel.",
    date: "2026-12-28",
    dateLabel: "28 Dec 2026",
    category: "Internship / Django",
    readMinutes: 4,
    cover: "/project-cover/aura?v=3",
    body: [
      {
        heading: "Two projects, two kinds of learning",
        paragraphs: [
          "During my CodeAlpha Full Stack Development internship I built Aura, a Django e-commerce platform with catalogue, cart, checkout and a store manager dashboard, and ConnectHub, a dark-mode social web app with login and registration.",
        ],
      },
      {
        heading: "Honest demos beat fake claims",
        paragraphs: [
          "Aura is labelled a demo catalogue and student project on the live site itself. Real, checkable work builds more trust than premium claims that the site cannot support.",
        ],
      },
      {
        heading: "Deploy everything",
        paragraphs: [
          "Both projects are live on Vercel. Fixing a paused database and a broken requirements file taught me more about real deployment than any tutorial.",
        ],
      },
    ],
  },
];
