"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AREAS, FLEET } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function CarouselsSection() {
  const areaTrackRef = useRef<HTMLDivElement | null>(null);
  const fleetTrackRef = useRef<HTMLDivElement | null>(null);
  const [areaProgress, setAreaProgress] = useState(18);
  const [fleetProgress, setFleetProgress] = useState(22);

  const handleScroll = (
    el: HTMLDivElement | null,
    setter: (v: number) => void
  ) => {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setter(100);
      return;
    }
    const pct = Math.min(100, Math.max(15, (el.scrollLeft / max) * 100));
    setter(pct);
  };

  const scrollByCard = (el: HTMLDivElement | null, dir: -1 | 1) => {
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <>
      {/* Service Areas Carousel (#areas) */}
      <section id="areas" className="bg-[#f6f6f7] py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">SERVICE AREAS</p>
                <h2 className="heading-display mt-3 max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                  Twelve corridors. One reliable 24/7 STC service to you.
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollByCard(areaTrackRef.current, -1)}
                  aria-label="Scroll service areas left"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0b0b0c] transition-colors hover:bg-[#0b0b0c] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(areaTrackRef.current, 1)}
                  aria-label="Scroll service areas right"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-[#0b0b0c] transition-colors hover:bg-[#0b0b0c] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Horizontal Card Track */}
          <div
            ref={areaTrackRef}
            onScroll={() => handleScroll(areaTrackRef.current, setAreaProgress)}
            className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {AREAS.map((area, idx) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group relative flex h-[410px] w-[290px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-[#0b0b0c] p-6 text-white shadow-md sm:w-[330px]"
              >
                <img
                  src={area.image}
                  alt={area.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

                <div className="relative z-10">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#eab308]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight">
                    {area.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-zinc-300">
                    {area.region}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 group-hover:text-[#eab308]">
                    <span>View {area.name} septic service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Accent Progress Bar + View All */}
          <div className="mt-6 flex items-center justify-between gap-6">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full rounded-full bg-[#eab308] transition-all duration-200"
                style={{ width: `${areaProgress}%` }}
              />
            </div>
            <Link
              href="/areas"
              className="shrink-0 text-sm font-bold text-[#0b0b0c] hover:text-[#d97706]"
            >
              All 12 Areas →
            </Link>
          </div>
        </div>
      </section>

      {/* Fleet & Equipment Strip (#fleet) */}
      <section id="fleet" className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">FLEET &amp; EQUIPMENT</p>
                <h2 className="heading-display mt-3 max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                  Built for tight lanes &amp; large societies
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <p className="hidden max-w-xs text-sm text-[#555760] md:block">
                  Compact mini tankers, heavy vacuum trucks, high-pressure
                  jetters, and mechanical de-silting rigs.
                </p>
                <button
                  type="button"
                  onClick={() => scrollByCard(fleetTrackRef.current, -1)}
                  aria-label="Scroll fleet left"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#0b0b0c] hover:bg-[#0b0b0c] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(fleetTrackRef.current, 1)}
                  aria-label="Scroll fleet right"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#0b0b0c] hover:bg-[#0b0b0c] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          <div
            ref={fleetTrackRef}
            onScroll={() => handleScroll(fleetTrackRef.current, setFleetProgress)}
            className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {FLEET.map((item) => (
              <div
                key={item.title}
                className="group relative flex h-[340px] w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl bg-[#0b0b0c] p-5 text-white sm:w-[300px]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

                <span className="relative z-10 inline-flex w-fit rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#eab308] backdrop-blur-md">
                  {item.tag}
                </span>

                <div className="relative z-10">
                  <h3 className="text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 h-1 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#0284c7] transition-all duration-200"
              style={{ width: `${fleetProgress}%` }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
