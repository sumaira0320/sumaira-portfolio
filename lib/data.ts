import { Code2, Server, Globe, Shield, Layout, Database, Rocket } from "lucide-react";

export const skills = [
  { name: "React", icon: Layout, level: 85, category: "Frontend" },
  { name: "JavaScript", icon: Code2, level: 85, category: "Frontend" },
  { name: "HTML5", icon: Globe, level: 90, category: "Frontend" },
  { name: "CSS3", icon: Globe, level: 85, category: "Frontend" },
  { name: "Node.js", icon: Server, level: 80, category: "Backend" },
  { name: "Express", icon: Server, level: 80, category: "Backend" },
  { name: "Django", icon: Shield, level: 80, category: "Backend" },
  { name: "Python", icon: Code2, level: 75, category: "Backend" },
  { name: "PHP", icon: Server, level: 70, category: "Backend" },
  { name: "Laravel", icon: Shield, level: 65, category: "Backend" },
  { name: "MongoDB", icon: Database, level: 80, category: "Database" },
  { name: "MySQL", icon: Database, level: 80, category: "Database" },
  { name: "Git", icon: Rocket, level: 80, category: "Tools" },
  { name: "GitHub", icon: Rocket, level: 85, category: "Tools" },
  { name: "REST APIs", icon: Globe, level: 80, category: "Backend" },
  { name: "Vercel", icon: Rocket, level: 85, category: "Tools" },
  { name: "Java", icon: Code2, level: 65, category: "Other" },
  { name: "C++", icon: Code2, level: 65, category: "Other" },
];

export const projects = [
  { id: 1, title: "EstateHub", description: "MERN real estate platform with listings and search, live at estatehub.site.", tech: ["React", "Node.js", "MongoDB"], category: "Full Stack", image: "/project-cover/estatehub?v=3", live: "https://estatehub.site", github: "https://github.com/sumaira0320/Estatehub-mern" },
  { id: 2, title: "Aura", description: "Django e-commerce demo catalogue with cart, checkout and store manager dashboard.", tech: ["Django", "Python"], category: "Full Stack", image: "/project-cover/aura?v=3", live: "https://aura-theta-gray.vercel.app", github: "https://github.com/sumaira0320/Aura" },
  { id: 3, title: "ConnectHub", description: "Dark-mode social web app with login and registration flows.", tech: ["Django", "Python"], category: "Full Stack", image: "/project-cover/connecthub?v=3", live: "https://connecthub-tan.vercel.app", github: "https://github.com/sumaira0320/codealpha_tasks" },
];

export const services = [
  { title: "Web Development", description: "Business websites, property platforms and dashboards with React and Node.js, responsive and live.", icon: Globe, features: ["React websites", "Node.js & Express APIs", "Hosting & deployment"], benefits: ["Responsive design", "Live deployment", "Clean structure"] },
  { title: "E-Commerce & Dashboards", description: "Online stores with catalogue, cart, checkout and store-manager dashboards in Django.", icon: Layout, features: ["Product catalogue & search", "Cart & checkout flow", "Admin dashboard"], benefits: ["Working demo first", "Honest labelling", "Easy management"] },
  { title: "Backend & Data", description: "Structured data for real applications, connected cleanly to the frontend.", icon: Server, features: ["MongoDB & MySQL", "REST APIs", "Authentication flows"], benefits: ["Clean data models", "Secure flows", "Scalable structure"] },
];

export const pricingPlans: { name: string; price: string; description: string; features: string[]; cta: string; recommended: boolean }[] = [];

export const testimonials: { name: string; role: string; content: string; image: string }[] = [];

export const faqs = [
  { question: "Are you open to internships?", answer: "Yes — I am seeking Software Engineer, Full-Stack or MERN Stack Developer internship opportunities." },
  { question: "Which technologies do you work with?", answer: "React, Node.js, Express and MongoDB for MERN projects, and Python with Django for e-commerce and dashboards, plus MySQL, PHP and Laravel." },
  { question: "Can I see your work live?", answer: "Yes — EstateHub, Aura and ConnectHub are all deployed live and linked from the projects page." },
];

export const experience = [
  { year: "2026", title: "Full Stack Development Intern", company: "CodeAlpha", description: "Built Aura e-commerce and ConnectHub, both deployed live on Vercel." },
  { year: "2023 – 2027", title: "BS Information Technology", company: "Baba Guru Nanak University, Nankana Sahib", description: "7th semester, CGPA 3.37/4.00." },
];
