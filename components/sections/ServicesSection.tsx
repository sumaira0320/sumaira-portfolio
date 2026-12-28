import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, Workflow, LayoutDashboard, Mail } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

export const portfolioServices = [
  {
    icon: Globe, color: "#0078d4", title: "Web Development",
    desc: "Business websites, property platforms and dashboards — responsive and live.",
    points: ["React websites", "Node.js & Express APIs", "Hosting & deployment"],
    brands: ["React", "JavaScript", "Node.js", "MongoDB"],
    price: "MERN", unit: "stack",
  },
  {
    icon: LayoutDashboard, color: "#0067b8", title: "E-Commerce & Dashboards",
    desc: "Online stores with catalogue, cart, checkout and store-manager dashboards.",
    points: ["Product catalogue & search", "Cart & checkout flow", "Admin dashboard"],
    brands: ["Django", "Python", "JavaScript", "CSS3"],
    price: "Django", unit: "stack",
  },
  {
    icon: Workflow, color: "#0067b8", title: "Backend & Data",
    desc: "Structured data for real applications, connected cleanly to the frontend.",
    points: ["MongoDB & MySQL", "REST APIs", "Authentication flows"],
    brands: ["MongoDB", "MySQL", "GitHub", "Vercel"],
    price: "APIs", unit: "backend",
  },
];

export function ServicesSection({ limit }: { limit?: number } = {}) {
  return (
    <section className="relative overflow-hidden py-20 md:py-24 bg-[#f7f9fc] dark:bg-[#0d1117] border-t border-gray-200 dark:border-gray-800">
      <Image src="/section-bg/services" alt="" fill className="object-cover opacity-40 dark:opacity-15" sizes="100vw" />
      <div className="absolute inset-0 bg-[#f7f9fc]/70 dark:bg-[#0d1117]/85" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-12 xl:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-black uppercase tracking-widest text-[#0078d4] mb-3">Services</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight uppercase">What I <span className="text-[#0078d4]">Build</span></h2>
            <p className="mt-4 text-sm md:text-base text-[#505050] dark:text-gray-400 max-w-2xl font-medium">
              Professional web development with real live projects — from business websites to e-commerce and dashboards, deployed properly.
            </p>
          </div>
          <Link href="/services" className="inline-flex w-fit items-center gap-2 bg-[#0078d4] text-white text-xs font-black uppercase tracking-widest px-7 py-3.5">
            All Services <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {(limit ? portfolioServices.slice(0, limit) : portfolioServices).map((s) => (
            <article key={s.title} className="bg-white dark:bg-[#161b22] border border-gray-200 dark:border-gray-800 p-5 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-14 h-14 flex items-center justify-center shrink-0" style={{ background: s.color + "18", color: s.color }}>
                  <s.icon size={30} />
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-black uppercase tracking-widest text-gray-400">{s.unit}</div>
                  <div className="text-2xl sm:text-3xl font-black leading-none mt-1 break-words" style={{ color: s.color }}>{s.price}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[#505050] dark:text-gray-400 font-medium mb-5">{s.desc}</p>
              <ul className="space-y-2 mb-7">
                {s.points?.map((p) => (
                  <li key={p} className="text-sm font-semibold flex gap-2"><span style={{ color: s.color }}>✓</span>{p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-auto border-t border-gray-100 dark:border-gray-800">
                <div className="flex flex-wrap items-center gap-2">
                  {s.brands.map((b) => (
                    <span key={b} title={b} className="w-10 h-10 bg-white flex items-center justify-center border border-gray-200 shadow-sm">
                      <BrandIcon name={b} size={23} />
                    </span>
                  ))}
                </div>
                <a
                  href={contact.emailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${s.title} by email`}
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:underline shrink-0"
                  style={{ color: s.color }}
                >
                  <Mail size={18} /> Get in Touch
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
