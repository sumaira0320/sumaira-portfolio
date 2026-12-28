"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MicrosoftHero } from "@/components/sections/MicrosoftHero";
import { MicrosoftQuickLinks } from "@/components/sections/MicrosoftQuickLinks";
import { ProjectsSlider } from "@/components/sections/ProjectsSlider";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { GitHubProjectsSection } from "@/components/sections/GitHubProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BrandIcon } from "@/components/BrandIcons";
import { article, contact } from "@/lib/portfolio";
import { ArrowRight, Home as HomeIcon, Search, Layers, Globe, Mail } from "lucide-react";

const highlights = [
  { icon: HomeIcon, title: "Property Listings", text: "Featured villas, apartments and commercial spaces with price, location, beds, baths and area." },
  { icon: Search, title: "Quick Property Search", text: "Search by location, property type and maximum budget from the home page." },
  { icon: Layers, title: "Full-Stack Structure", text: "Separate frontend and backend architecture in the Estatehub-mern repository." },
];

export default function Home() {
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <MicrosoftHero data={{
        tagline: "Full Stack · MERN · Django",
        title: "Sumaira Ghazal — Building Web Products That Work Live",
        heroDescription: "BSIT final-year student and Full Stack Developer. I built EstateHub, a live real-estate platform, plus Aura e-commerce and ConnectHub during my CodeAlpha internship — all deployed and open to check.",
      }} />
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20"><MicrosoftQuickLinks /></div>

      {/* Latest live work first: EstateHub */}
      <section className="relative overflow-hidden mt-8 md:mt-14 py-10 md:py-14">
        <Image src="/section-bg/estatehub" alt="" fill className="object-cover opacity-45 dark:opacity-20" sizes="100vw" />
        <div className="absolute inset-0 bg-white/55 dark:bg-[#111]/75" />
        <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-[#1a1a1a] shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
          <div className="relative aspect-video lg:aspect-auto lg:min-h-[460px] bg-[#f7f9fc]">
            <Image src="/project-cover/estatehub?v=3" alt="EstateHub MERN real estate platform" fill className="object-contain" sizes="(max-width:1024px) 100vw, 50vw" priority />
            <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[#0e753d] text-white text-[10px] font-black uppercase tracking-widest shadow">Live Now</span>
          </div>
          <div className="p-5 sm:p-7 md:p-12">
            <div className="text-xs font-black uppercase text-[#0067b8] tracking-widest mb-3">Latest Work · December 2026</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase leading-tight mb-4">
              EstateHub Platform <span className="text-[#2f9be8]">Highlights</span>
            </h2>
            <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 font-medium leading-relaxed mb-8">
              EstateHub is my live property platform — visitors can browse featured listings and search
              properties by location, type and budget.
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8">
              <div className="flex min-w-0 flex-col items-center rounded-2xl border border-gray-200 bg-gradient-to-b from-[#f7f9fc] to-white px-1.5 py-4 text-center shadow-[0_6px_18px_rgba(11,42,74,0.06)] dark:border-gray-800 dark:from-[#111] dark:to-[#1a1a1a] sm:px-3 sm:py-5">
                <span className="relative mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f6ee] text-[#0e753d] sm:h-12 sm:w-12">
                  <Globe size={22} />
                  <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2fbf71]" aria-hidden="true" />
                </span>
                <div className="text-base font-black leading-tight text-[#0b2a4a] dark:text-white sm:text-xl">Live</div>
                <div className="mt-1 break-all text-[9px] font-bold leading-snug tracking-wide text-gray-500 sm:text-[11px]">estatehub.site</div>
              </div>
              <div className="flex min-w-0 flex-col items-center rounded-2xl border border-gray-200 bg-gradient-to-b from-[#f7f9fc] to-white px-1.5 py-4 text-center shadow-[0_6px_18px_rgba(11,42,74,0.06)] dark:border-gray-800 dark:from-[#111] dark:to-[#1a1a1a] sm:px-3 sm:py-5">
                <span className="mb-2.5 flex h-10 items-center justify-center gap-1 sm:h-12 sm:gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm min-[400px]:h-9 min-[400px]:w-9 sm:h-12 sm:w-12"><BrandIcon name="React" size={22} /></span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm min-[400px]:h-9 min-[400px]:w-9 sm:h-12 sm:w-12"><BrandIcon name="Node.js" size={22} /></span>
                </span>
                <div className="text-base font-black leading-tight text-[#0b2a4a] dark:text-white sm:text-xl">MERN</div>
                <div className="mt-1 text-[9px] font-bold leading-snug tracking-wide text-gray-500 sm:text-[11px]">React + Node.js</div>
              </div>
              <div className="flex min-w-0 flex-col items-center rounded-2xl border border-gray-200 bg-gradient-to-b from-[#f7f9fc] to-white px-1.5 py-4 text-center shadow-[0_6px_18px_rgba(11,42,74,0.06)] dark:border-gray-800 dark:from-[#111] dark:to-[#1a1a1a] sm:px-3 sm:py-5">
                <span className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf3fb] text-[#0067b8] sm:h-12 sm:w-12">
                  <Search size={22} />
                </span>
                <div className="text-base font-black leading-tight text-[#0b2a4a] dark:text-white sm:text-xl">Search</div>
                <div className="mt-1 text-[9px] font-bold leading-snug tracking-wide text-gray-500 sm:text-[11px]">Location · Type · Budget</div>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="https://estatehub.site" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#0067b8] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5">
                Visit Live Website <ArrowRight size={15} />
              </a>
              <Link href="/projects/estatehub" className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#0067b8]">
                Project Details
              </Link>
              <a href="https://github.com/sumaira0320/Estatehub-mern" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 font-black text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#0067b8]">
                GitHub Code
              </a>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-5">
          {highlights.map((h) => (
            <div key={h.title} className="border border-gray-200 dark:border-gray-800 hover:border-[#0067b8] hover:-translate-y-0.5 transition-all p-7 bg-white dark:bg-[#1a1a1a]">
              <h.icon className="text-[#0067b8] mb-5" size={30} />
              <h3 className="text-lg font-bold mb-2">{h.title}</h3>
              <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{h.text}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <ServicesSection limit={3} />
      <div className="relative overflow-hidden">
        <Image src="/section-bg/projects" alt="" fill className="object-cover opacity-35 dark:opacity-15" sizes="100vw" />
        <div className="absolute inset-0 bg-white/65 dark:bg-[#111]/80" />
        <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20 pb-4">
        <ProjectsSlider />

        <GitHubProjectsSection />

        <section className="mt-20 border border-gray-200 dark:border-gray-800 bg-[#f7f7f7] dark:bg-[#1a1a1a] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
          <span className="bg-white border border-gray-200 shadow-sm w-16 h-16 flex items-center justify-center shrink-0">
            <BrandIcon name="LinkedIn" size={36} />
          </span>
          <div>
            <div className="text-xs font-black uppercase text-[#0077B5] tracking-widest mb-2">Blog · Building in Public</div>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug mb-3">{article.title}</h2>
            <p className="text-sm md:text-base text-[#505050] dark:text-gray-400 font-medium leading-relaxed mb-6">{article.description}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0077B5] hover:underline">
                Read the article <ArrowRight size={15} />
              </a>
              <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline">
                All blog articles <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
        </div>
      </div>
      <TestimonialsSection />
      <CertificationsSection featuredOnly />
      <section className="relative overflow-hidden py-20 px-4 md:px-12 xl:px-20 bg-[#0b2a4a] text-center text-white">
        <Image src="/section-bg/contact" alt="" fill className="object-cover opacity-25" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a4a]/85 via-[#0b2a4a]/80 to-[#0b2a4a]/70" />
        <div className="relative">
        <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-tight mb-4">Have a Project or Internship in Mind?</h2>
        <p className="text-sm md:text-base text-blue-100 max-w-xl mx-auto font-medium mb-8">Websites, e-commerce stores and dashboards — built professionally and delivered live.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-white text-[#0b2a4a] font-black text-xs uppercase tracking-widest px-8 py-3.5">Contact Me</Link>
          <a href={contact.emailLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 border border-white/50 font-black text-xs uppercase tracking-widest pl-2.5 pr-8 py-2.5">
            <span className="bg-white w-7 h-7 flex items-center justify-center text-[#0067b8]"><Mail size={17} /></span>
            Email Me
          </a>
        </div>
        </div>
      </section>
    </div>
  );
}
