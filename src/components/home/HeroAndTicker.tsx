"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Phone } from "lucide-react";
import { AREAS, BUSINESS } from "@/data/business";

const HERO_SLIDES = [
  {
    src: "/media/hero-1-heavy-tanker.webp",
    alt: "Govinda heavy-duty sewerage and septic tank cleaning vacuum tanker in Hyderabad",
  },
  {
    src: "/media/hero-2-eicher-tanker.webp",
    alt: "Eicher septic vacuum suction tanker parked for residential and commercial dispatch",
  },
  {
    src: "/media/hero-3-compact-tanker.webp",
    alt: "Compact septic suction tanker servicing an institutional campus in Hyderabad",
  },
];

export function HeroAndTicker() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {/* Full-Viewport Dark Hero */}
      <section
        id="hero"
        className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-[#0b0b0c] pt-24 pb-16 text-white md:min-h-screen"
      >
        {/* Cross-fading Background Fleet Photos */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fetchPriority={idx === 0 ? "high" : "auto"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                idx === slideIndex ? "opacity-55 scale-105" : "opacity-0 scale-100"
              }`}
              style={{ transitionDuration: "1400ms" }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-[#0b0b0c]" />
        </div>

        {/* Centered Editorial Hero Content */}
        <div className="container-editorial relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-[#eab308]/35 bg-black/50 px-5 py-1.5 backdrop-blur-md">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#eab308] sm:text-xs">
              Hyderabad&apos;s #1 Septic Tank Service
            </span>
          </div>

          <h1 className="heading-display mt-6 max-w-4xl text-4xl font-extrabold text-white sm:text-6xl lg:text-[68px]">
            Spotless septic cleaning,
            <br />
            <span className="text-[#eab308]">dispatched 24/7.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg md:text-xl">
            Trusted across Hyderabad &amp; Secunderabad for mechanized vacuum
            pumping, high-pressure sewer jetting, and non-hazardous sludge
            removal—365 days a year.
          </p>

          {/* Dual Pill CTAs */}
          <div className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#eab308] px-8 text-base font-bold text-[#0b0b0c] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#facc15]"
            >
              <Phone className="h-5 w-5" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href="#process"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
            >
              <span>See how it works</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-6 text-xs font-medium tracking-wide text-zinc-300 sm:text-sm">
            Instant quote by tank size &amp; location · Residential · Apartments ·
            Commercial
          </p>
        </div>
      </section>

      {/* 12-Area Coverage Ticker Strip */}
      <div className="overflow-hidden border-b border-black/5 bg-white py-6">
        <div className="animate-marquee items-center">
          {[...AREAS, ...AREAS].map((area, index) => (
            <div
              key={`${area.slug}-${index}`}
              className="flex items-center gap-6 px-5 text-sm font-semibold tracking-wide text-[#0b0b0c]/75"
            >
              <span className="h-2 w-2 rounded-full bg-[#0284c7]" />
              <span className="whitespace-nowrap uppercase tracking-[0.12em]">
                {area.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
