"use client";

import React, { useEffect, useState } from "react";
import { BrandIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/portfolio";

/**
 * Floating email button shown on every public page.
 */
export function EmailFloat() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onMenu = (e: Event) => setMenuOpen(Boolean((e as CustomEvent).detail));
    window.addEventListener("portfolio-menu", onMenu);
    return () => window.removeEventListener("portfolio-menu", onMenu);
  }, []);
  if (menuOpen) return null;
  const href = `mailto:${contact.email}?subject=${encodeURIComponent("Portfolio enquiry")}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Email Sumaira Ghazal"
      className="group fixed bottom-3 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#0067b8] text-white shadow-[0_6px_18px_rgba(0,103,184,0.35)] transition-all duration-300 hover:bg-[#005da6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0067b8]/40 sm:bottom-5 sm:right-5 sm:h-11 sm:w-11"
    >
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
        <BrandIcon name="LinkedIn" size={18} />
        <span
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2fbf71]"
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
