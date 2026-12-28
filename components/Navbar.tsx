"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Mail,
  MessageCircle,
  Home,
  FolderGit2,
  Wrench,
  Award,
  BookOpen,
  User,
  Phone,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { contact } from "@/lib/portfolio";

// Unified professional scheme: navy #0b2a4a / blue #0067b8, red accent sparingly.
const navLinks = [
  { name: "Home", href: "/", Icon: Home },
  { name: "Projects", href: "/projects", Icon: FolderGit2 },
  { name: "Services", href: "/services", Icon: Wrench },
  { name: "Certificates", href: "/certificates", Icon: Award },
  { name: "Blog", href: "/blog", Icon: BookOpen },
  { name: "About", href: "/about", Icon: User },
  { name: "Contact", href: "/contact", Icon: Phone },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) { setPrevPathname(pathname); setIsOpen(false); }
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("portfolio-menu", { detail: isOpen }));
  }, [isOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 dark:bg-[#0d1117]/95",
        scrolled
          ? "shadow-[0_1px_0_rgba(15,23,42,0.08),0_10px_30px_rgba(15,23,42,0.07)]"
          : "shadow-[0_1px_0_rgba(15,23,42,0.08)]"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Logo: red script + role line (unchanged) */}
          <Link href="/" className="group flex shrink-0 flex-col justify-center gap-0.5 py-1" aria-label="Sumaira Ghazal — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo"
              alt="Sumaira"
              width={640}
              height={260}
              className="h-8 w-auto max-w-[150px] sm:max-w-none transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
            />
            <span className="flex items-center gap-1.5 pl-0.5">
              <span className="h-3 w-[3px] shrink-0 bg-[#d92323]" aria-hidden="true" />
              <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.32em] text-[#0b2a4a] dark:text-white sm:text-[9.5px]">
                Full Stack Developer
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2fbf71]" aria-hidden="true" />
            </span>
          </Link>

          {/* Desktop nav: clean text pills, active blue filled */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const { Icon } = link;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-all hover:-translate-y-px xl:px-3.5 xl:text-sm",
                    active
                      ? "bg-[#0067b8] text-white shadow-[0_6px_16px_rgba(0,103,184,0.35)]"
                      : "text-slate-600 hover:bg-[#e8f2fc] hover:text-[#0b2a4a] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  )}
                >
                  <Icon size={15} aria-hidden="true" className={active ? "text-white" : "text-[#0067b8] dark:text-[#6cb8f5]"} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="/contact"
              aria-label="Contact Sumaira Ghazal"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 px-3.5 py-2 text-[13px] xl:px-4 xl:text-sm font-semibold text-slate-700 transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <MessageCircle size={15} /> Contact
            </a>
            <a
              href={contact.emailLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Sumaira Ghazal"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0067b8] py-2.5 pl-3 pr-4 text-[13px] xl:pr-5 xl:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#005da6]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <Mail size={16} className="text-[#0067b8]" />
              </span>
              Hire Me
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 transition-colors hover:bg-slate-100 dark:text-white dark:hover:bg-white/10 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden",
          isOpen ? "max-h-[640px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="space-y-2 border-t border-slate-100 bg-[#f7f9fc] px-4 py-4 dark:border-white/10 dark:bg-[#0d1117]" aria-label="Mobile">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            const { Icon } = link;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[52px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[15px] font-semibold transition-all active:scale-[0.99]",
                  active
                    ? "bg-gradient-to-r from-[#0b2a4a] to-[#0067b8] text-white shadow-[0_10px_24px_rgba(0,103,184,0.35)]"
                    : "border border-slate-200/80 bg-white text-[#0b2a4a] shadow-[0_2px_10px_rgba(11,42,74,0.06)] hover:border-[#bcd9f2] dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-none"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#e8f2fc] text-[#0b2a4a] dark:bg-[#0067b8]/20 dark:text-[#6cb8f5]"
                  )}
                  aria-hidden="true"
                >
                  <Icon size={18} />
                </span>
                <span className="flex-1">{link.name}</span>
                {active ? (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#d90429] ring-2 ring-white/60" aria-hidden="true" />
                ) : (
                  <ChevronRight size={18} className="shrink-0 text-slate-300 dark:text-slate-500" aria-hidden="true" />
                )}
              </Link>
            );
          })}
          <div className="flex flex-col gap-2 pt-2">
            <a
              href="/contact"
              aria-label="Contact Sumaira Ghazal"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-[15px] font-semibold text-[#0b2a4a] transition-colors hover:border-[#0067b8] hover:text-[#0067b8] dark:border-white/20 dark:bg-transparent dark:text-white"
            >
              <MessageCircle size={17} /> Contact Me
            </a>
            <a
              href={contact.emailLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Sumaira Ghazal"
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0067b8] py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,103,184,0.35)] transition-colors hover:bg-[#005da6]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <Mail size={16} className="text-[#0067b8]" />
              </span>
              Email Me
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
