"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, ShieldCheck, Globe, Zap, Clock, MessageSquare, Star, Plus, Minus } from "lucide-react";
import { ServicesSection } from "@/components/sections/ServicesSection";

const whyCards = [
  { icon: Clock, title: "Clear Timeline", desc: "Scope and delivery date confirmed before work starts." },
  { icon: ShieldCheck, title: "Live-Tested Quality", desc: "Every feature checked live before it is called done." },
  { icon: MessageSquare, title: "Simple Communication", desc: "Direct email updates in simple language, no jargon." },
  { icon: Zap, title: "Fast Performance", desc: "Optimized images and builds so pages open quickly on mobile." },
  { icon: Globe, title: "Based in Pakistan", desc: "Mananwala, Sheikhupura — open to internship opportunities." },
  { icon: Star, title: "Real Live Proof", desc: "Three live projects and real certificates you can open yourself." },
];

const processSteps = [
  { step: "01", title: "Discovery", desc: "Understand your requirements, goals, and timeline." },
  { step: "02", title: "Plan", desc: "A clear project plan with pages, features and timeline." },
  { step: "03", title: "Development", desc: "Regular milestone updates as your project is built with clean code." },
  { step: "04", title: "Delivery", desc: "Final delivery deployed live, tested on real pages." },
];

const faqs = [
  { question: "Are you open to internships?", answer: "Yes — I am seeking Software Engineer, Full-Stack or MERN Stack Developer internship opportunities." },
  { question: "How do we start?", answer: "Email me at sumairaghazal0320@gmail.com with what you need. I will ask a few simple questions, then share a clear plan and timeline." },
  { question: "Can I see your work live?", answer: "Yes — EstateHub, Aura and ConnectHub are all deployed live and linked from the projects page." },
  { question: "Which technologies do you use?", answer: "React, Node.js, Express and MongoDB for MERN projects, and Python with Django for e-commerce and dashboards, plus MySQL, PHP and Laravel." },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return (
    <div className="bg-white dark:bg-[#111] min-h-screen text-[#242424] dark:text-white font-sans">
      <section className="relative overflow-hidden bg-[#0d0d0d] pt-12 pb-20 md:pt-16 md:pb-32 px-4 md:px-12 xl:px-20">
        <div className="absolute inset-0 z-0">
          <Image src="/section-bg/services" alt="Services Background" fill className="object-cover opacity-40" sizes="100vw" priority />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent z-10" />
        <div className="relative z-20 max-w-[1600px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-4">What I Offer</div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-tight">
              My <span className="text-[#2f9be8]">Services</span>
            </h1>
            <p className="text-sm md:text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Professional web development with real live projects — business websites, e-commerce stores and dashboards, deployed properly.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#0067b8] text-white font-bold px-6 py-3 text-sm uppercase tracking-widest">
                Get in Touch <ChevronRight size={16} />
              </Link>
              <a href="#services" className="inline-flex items-center gap-2 border border-white/30 text-white font-bold px-6 py-3 hover:border-[#0067b8] hover:text-[#2f9be8] transition-colors text-sm uppercase tracking-widest">
                Browse Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0b2a4a] py-6 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-white">
          {[
            { label: "Core Services", value: "3" },
            { label: "Live Projects", value: "3" },
            { label: "CGPA", value: "3.37" },
            { label: "Semester", value: "7th" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="text-center md:text-left">
              <div className="text-3xl font-black">{s.value}</div>
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-200 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <div id="services"><ServicesSection /></div>

      <section className="py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-3">Why Me</div>
          <h2 className="text-3xl md:text-5xl font-semibold uppercase tracking-tight mb-12">Real Work, <span className="text-[#2f9be8]">Honest Claims</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyCards.map((c) => (
              <div key={c.title} className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] p-7 hover:border-[#0067b8] transition-colors">
                <c.icon className="text-[#0067b8] mb-5" size={30} />
                <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-12 xl:px-20 bg-[#f7f9fc] dark:bg-[#0d1117] border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-3">Process</div>
          <h2 className="text-3xl md:text-5xl font-semibold uppercase tracking-tight mb-12">How I <span className="text-[#2f9be8]">Work</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((s) => (
              <div key={s.step} className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 p-7">
                <div className="text-4xl font-black text-[#0067b8] mb-4">{s.step}</div>
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2"><Check size={18} className="text-[#107c10]" />{s.title}</h3>
                <p className="text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-12 xl:px-20">
        <div className="max-w-[900px] mx-auto">
          <div className="text-xs font-black uppercase text-[#2f9be8] tracking-widest mb-3">FAQ</div>
          <h2 className="text-3xl md:text-5xl font-semibold uppercase tracking-tight mb-12">Common <span className="text-[#2f9be8]">Questions</span></h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.question} className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold">
                  {f.question}
                  {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-[#505050] dark:text-gray-400 leading-relaxed font-medium">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
