"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcons";
import { projects } from "@/lib/portfolio";

/**
 * Featured Projects slider — navy/blue gradient panel with red accent,
 * scroll-snap swipe on mobile, labeled option pills + glass arrows on all sizes.
 */
export function ProjectsSlider() {
  const featured = projects.filter((p) => p.featured);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = (active + dir + featured.length) % featured.length;
      setActive(next);
      scrollToIndex(next);
    },
    [active, featured.length, scrollToIndex],
  );

  // Gentle auto-advance; pauses on hover/touch/focus and for reduced motion.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), 5500);
    return () => window.clearInterval(id);
  }, [paused, step]);

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const mid = el.offsetLeft - track.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(mid - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }

  return (
    <section
      aria-label="Featured projects slider"
      className="relative mt-16 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0b2a4a] via-[#0d3a63] to-[#0067b8] shadow-[0_24px_60px_rgba(11,42,74,0.35)] md:mt-24 md:rounded-[32px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* decorative glows + red accent line */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2f9be8]/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#d90429]/20 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#d90429] via-[#2f9be8] to-[#2fbf71]" />

      <div className="relative px-4 pb-6 pt-8 sm:px-8 md:px-10 md:pb-8 md:pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[11px] font-black uppercase tracking-[0.2em] text-[#7cc4ff]">
              Live Work · Swipe to Explore
            </div>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
              Featured <span className="text-[#7cc4ff]">Projects</span>
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 items-center rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-black tabular-nums tracking-[0.18em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md">
              {String(active + 1).padStart(2, "0")}
              <span className="mx-1 text-white/50">/</span>
              <span className="text-white/70">{String(featured.length).padStart(2, "0")}</span>
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white shadow-[0_10px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all duration-200 hover:border-white/70 hover:bg-white/20 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowLeft size={19} strokeWidth={2.4} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white shadow-[0_10px_24px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all duration-200 hover:border-white/70 hover:bg-white/20 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowRight size={19} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-8 sm:px-8 md:-mx-10 md:gap-6 md:px-10"
        >
          {featured.map((p, i) => (
            <article
              key={p.id}
              aria-label={p.title}
              className={`flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl bg-white shadow-[0_16px_40px_rgba(0,0,0,0.28)] transition-all duration-500 dark:bg-[#161b22] min-[480px]:w-[68%] sm:w-[56%] lg:w-[42%] xl:w-[36%] ${
                i === active ? "opacity-100 ring-2 ring-[#2f9be8]" : "opacity-85"
              }`}
            >
              <Link href={`/projects/${p.id}`} className="relative block aspect-video overflow-hidden bg-[#f7f9fc]" aria-label={`View ${p.title} details`}>
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-contain"
                  sizes="(max-width:640px) 86vw, (max-width:1024px) 56vw, 42vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0e753d] px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-white shadow">
                  Live
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-base font-bold leading-snug text-[#242424] dark:text-white sm:text-lg">
                  <Link href={`/projects/${p.id}`} className="hover:text-[#0067b8]">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm font-medium leading-relaxed text-[#505050] dark:text-gray-300">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 border border-gray-200 bg-white px-2 py-1.5 text-[9px] font-black uppercase tracking-widest text-gray-600 dark:border-gray-700"
                    >
                      <BrandIcon name={t} size={14} />
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                  <Link
                    href={`/projects/${p.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#0067b8] hover:underline"
                  >
                    View details <ArrowRight size={14} />
                  </Link>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#0e753d] hover:underline"
                  >
                    Live site <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* labeled option pills */}
        <div
          role="tablist"
          aria-label="Choose project"
          className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {featured.map((p, i) => {
            const label = p.title.includes("Portfolio")
              ? "Portfolio"
              : p.title.split(" — ")[0];
            const isActive = i === active;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                onClick={() => {
                  setActive(i);
                  scrollToIndex(i);
                }}
                aria-label={`Go to ${p.title}`}
                aria-selected={isActive}
                aria-current={isActive}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d3a63] active:scale-95 sm:px-5 ${
                  isActive
                    ? "border border-white bg-white text-[#0b2a4a] shadow-[0_10px_26px_rgba(0,0,0,0.32)]"
                    : "border border-white/35 bg-white/10 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md hover:border-white/65 hover:bg-white/20 hover:text-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-[#d90429]" : "bg-white/45"
                  }`}
                />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
