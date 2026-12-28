"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, BookOpen, ChevronRight, Globe, Mail, MapPin } from "lucide-react";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { Timeline } from "@/components/sections/Timeline";
import { BrandIcon } from "@/components/BrandIcons";
import { article, contact } from "@/lib/portfolio";

const facts = [
  { icon: MapPin, label: "Location", value: contact.location, href: "" },
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Globe, label: "Website", value: "sumaira-portfolio-beta.vercel.app", href: "https://sumaira-portfolio-beta.vercel.app" },
  { icon: BookOpen, label: "University", value: "Baba Guru Nanak University", href: "" },
  { icon: Award, label: "CGPA", value: "3.37 / 4.00", href: "" },
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express",
  "MongoDB", "Python", "Django", "PHP", "Laravel", "MySQL",
  "Java", "C++", "Git", "GitHub", "REST APIs", "Vercel",
];

const socials = [
  ["GitHub", contact.github],
  ["LinkedIn", contact.linkedin],
] as const;

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] pt-12 pb-20 md:pt-16 md:pb-28 px-4 md:px-12 xl:px-20">
        <Image src="/section-bg/about" alt="" fill className="object-cover opacity-40" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/85 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-4">About Me</div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-4">Sumaira <span className="text-[#2f9be8]">Ghazal</span></h1>
            <div className="text-sm md:text-base text-[#2f9be8] font-black uppercase tracking-widest mb-6">Full Stack Developer · MERN · Django</div>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-8 max-w-xl">
              BSIT student at Baba Guru Nanak University, Nankana Sahib (7th semester, CGPA 3.37) and Full Stack Developer.
              I built EstateHub, a live MERN real-estate platform, plus Aura e-commerce and ConnectHub during my CodeAlpha internship.
              Seeking Software, Full-Stack and MERN internship opportunities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#0067b8] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">Let&apos;s Work Together <ChevronRight size={15} /></Link>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/30 text-white font-black text-xs uppercase tracking-widest pl-2.5 pr-7 py-2.5 hover:border-[#0067b8]">
                <span className="bg-white w-7 h-7 flex items-center justify-center"><BrandIcon name="LinkedIn" size={18} /></span>LinkedIn
              </a>
              <a href={contact.emailLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/30 text-white font-black text-xs uppercase tracking-widest pl-2.5 pr-7 py-2.5 hover:border-[#0067b8]">
                <span className="bg-white w-7 h-7 flex items-center justify-center text-[#0067b8]"><Mail size={17} /></span>Email Me
              </a>
            </div>
          </motion.div>
          <figure className="w-full max-w-md mx-auto">
            <div className="relative aspect-square overflow-hidden border-4 border-white/15 shadow-2xl bg-[#111]">
              <Image src="/profile-photo" alt="Sumaira Ghazal" fill className="object-cover object-[center_30%]" sizes="(max-width:1024px) 90vw, 448px" priority />
            </div>
            <figcaption className="bg-white text-[#242424] px-5 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 shadow-xl">
              <span>
                <span className="block text-sm font-black uppercase tracking-wide">Sumaira Ghazal</span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-0.5">Full Stack Developer · Mananwala, Pakistan</span>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#107c10] shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#107c10] animate-pulse" /> Available
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#0b2a4a] py-6 px-4 md:px-12 xl:px-20 text-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-2 min-w-0">
              <f.icon size={16} className="opacity-80 shrink-0" />
              <div className="min-w-0">
                <div className="text-[9px] font-bold uppercase tracking-widest text-blue-200">{f.label}</div>
                {f.href ? <a href={f.href} className="text-[11px] font-black break-all block leading-snug hover:underline">{f.value}</a> : <div className="text-[11px] font-black break-words leading-snug">{f.value}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-14">
          <div>
            <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-3">Professional Overview</div>
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-6">Who I <span className="text-[#2f9be8]">Am</span></h2>
            <p className="text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium mb-6">
              I build complete web products — real estate platforms, e-commerce stores, social apps and dashboards.
              My strongest live proof is EstateHub at estatehub.site, with Aura and ConnectHub from my CodeAlpha
              internship also deployed live for anyone to check.
            </p>
            <div className="border-l-4 border-[#0067b8] bg-[#f7f9fc] dark:bg-[#1a1a1a] p-6 mb-8">
              <h3 className="text-lg font-bold mb-2">My EstateHub Story</h3>
              <p className="text-sm md:text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium">
                EstateHub is my MERN property platform, live on its own domain with featured listings and quick
                search by location, type and budget. Deploying it properly and verifying the live domain taught
                me that a project is not finished until real visitors can open it.
              </p>
            </div>
            <p className="text-base text-[#505050] dark:text-gray-300 leading-relaxed font-medium mb-8">
              I also write about building and deploying real projects on my blog, including
              “{article.title}”.
            </p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0077B5] hover:underline">
              <BrandIcon name="LinkedIn" size={17} /> Read the article
            </a>
          </div>
          <div>
            <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-3">Technical Stack</div>
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-6">Core <span className="text-[#2f9be8]">Skills</span></h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {skills.map((s) => (
                <div key={s} className="flex items-center gap-2.5 text-[13px] font-bold border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] px-3 py-2.5 hover:border-[#0067b8] transition-colors">
                  <span className="w-9 h-9 bg-white border border-gray-200 shadow-sm flex items-center justify-center shrink-0"><BrandIcon name={s} size={21} /></span>
                  <span className="min-w-0 break-words leading-tight">{s}</span>
                </div>
              ))}
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-8 mb-3">Connect With Me</div>
            <div className="flex flex-wrap gap-3">
              {socials.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-[11px] font-black uppercase tracking-widest border border-gray-300 dark:border-gray-700 pl-2 pr-4 py-2 hover:border-[#0067b8] transition-colors">
                  <span className="bg-white w-7 h-7 flex items-center justify-center border border-gray-200"><BrandIcon name={label} size={17} /></span>{label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Timeline />
      <CertificationsSection />
      <section className="py-20 px-4 text-center bg-[#0b2a4a] text-white">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Let&apos;s Work Together</h2>
        <p className="text-sm md:text-base text-blue-100 max-w-xl mx-auto font-medium mb-8">Open to Software, Full-Stack and MERN internship opportunities.</p>
        <Link href="/contact" className="inline-block bg-white text-[#0b2a4a] font-black text-xs uppercase tracking-widest px-8 py-3.5">Contact Me</Link>
      </section>
    </div>
  );
}
