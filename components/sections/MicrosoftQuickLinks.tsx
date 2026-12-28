import React from "react";
import Link from "next/link";
import { Monitor, Briefcase, Mail, FileText, Award } from "lucide-react";

export function MicrosoftQuickLinks() {
  const links = [
    { name: "My Projects", icon: Monitor, href: "/projects" },
    { name: "Services", icon: Briefcase, href: "/services" },
    { name: "Certificates", icon: Award, href: "/certificates" },
    { name: "About Me", icon: FileText, href: "/about" },
    { name: "Contact Me", icon: Mail, href: "/contact" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-y-7 gap-x-3 sm:gap-x-10 md:gap-16 mt-10 sm:mt-12 py-7 sm:py-8">
      {links.map((link) => (
        <Link key={link.name} href={link.href} className="flex w-[30%] flex-col items-center group text-[#242424] dark:text-white min-[480px]:w-[18%] sm:w-auto">
          <div className="w-8 h-8 md:w-10 md:h-10 mb-3 text-[#2f9be8] dark:text-[#4da3ff] transition-transform duration-300 group-hover:-translate-y-1">
            <link.icon className="w-full h-full" strokeWidth={1.5} />
          </div>
          <span className="text-[13px] sm:text-sm md:text-base font-semibold group-hover:underline underline-offset-4 decoration-2 text-center leading-snug">{link.name}</span>
        </Link>
      ))}
    </div>
  );
}
