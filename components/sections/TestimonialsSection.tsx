"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Bot, GraduationCap, ShieldCheck } from "lucide-react";

/**
 * Proof of work — deliberately NOT invented testimonials.
 * Every card states a verifiable fact about live, shipped work and
 * links to the live evidence so a client can check it in one click.
 */
const proof = [
  {
    icon: Bot,
    title: "Live platform on its own domain",
    text: "EstateHub runs at estatehub.site with featured property listings and quick search by location, type and budget.",
    source: "EstateHub",
    role: "MERN real estate platform, live",
    href: "https://estatehub.site",
    linkLabel: "Open live website",
  },
  {
    icon: GraduationCap,
    title: "CodeAlpha internship projects",
    text: "Aura and ConnectHub were built as Full Stack Development internship tasks and deployed live on Vercel.",
    source: "CodeAlpha",
    role: "Django e-commerce and social app",
    href: "https://github.com/sumaira0320/codealpha_tasks",
    linkLabel: "View code",
  },
  {
    icon: BadgeCheck,
    title: "Certificates and education",
    text: "CodeAlpha Full Stack Development internship, Cisco Packet Tracer credential, and BSIT at Baba Guru Nanak University with CGPA 3.37.",
    source: "CodeAlpha · Cisco · BGNU",
    role: "7th semester, 2023–2027",
    href: "/certificates",
    linkLabel: "View certificates",
  },
  {
    icon: ShieldCheck,
    title: "Active GitHub profile",
    text: "Profile README, pinned projects and daily genuine issues and pull requests in my own repositories.",
    source: "GitHub",
    role: "github.com/sumaira0320",
    href: "https://github.com/sumaira0320",
    linkLabel: "Open GitHub",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden border-t border-gray-100 bg-white py-20 dark:border-gray-800 dark:bg-[#121212] md:py-24">
      <Image src="/section-bg/about" alt="" fill className="object-cover opacity-25 dark:opacity-10" sizes="100vw" />
      <div className="absolute inset-0 bg-white/70 dark:bg-[#121212]/85" />
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-12 xl:px-20">
        <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div className="space-y-4">
            <div className="text-xs font-black uppercase tracking-widest text-[#0067b8]">Proof of Work</div>
            <h2 className="text-3xl font-semibold uppercase tracking-tight text-[#242424] dark:text-white md:text-5xl">
              Real Work, <span className="text-[#2f9be8]">Live Proof</span>
            </h2>
            <p className="max-w-2xl text-sm font-medium text-[#505050] dark:text-gray-400 md:text-lg">
              No invented reviews. Every card below is live work you can open and check yourself
              in one click.
            </p>
          </div>
          <div className="mb-4 hidden h-[2px] flex-grow bg-gray-200 dark:bg-gray-800 md:mx-12 md:block" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col gap-4 border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(11,42,74,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#0067b8] dark:border-gray-800 dark:bg-[#1a1a1a]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf3fb] text-[#0067b8] dark:bg-white/10">
                <item.icon size={24} />
              </span>
              <h3 className="text-base font-bold leading-snug text-[#242424] dark:text-white">{item.title}</h3>
              <p className="flex-grow text-sm font-medium leading-relaxed text-[#505050] dark:text-gray-300">
                {item.text}
              </p>
              <div className="border-t border-gray-100 pt-4 dark:border-gray-700">
                <div className="text-sm font-bold text-[#242424] dark:text-white">{item.source}</div>
                <div className="mt-0.5 text-xs font-medium text-[#505050] dark:text-gray-400">{item.role}</div>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline"
                >
                  {item.linkLabel} <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
