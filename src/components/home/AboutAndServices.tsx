"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";
import { BUSINESS, SERVICES } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function AboutAndServices() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      {/* About Section (#about) */}
      <section id="about" className="bg-[#f6f6f7] py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow-light">ABOUT GOVINDA</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="heading-display max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                20+ years keeping Hyderabad clean
              </h2>
              <p className="max-w-sm text-base text-[#555760]">
                From Kokapet dispatch to spotless final washdown—365 days a year.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left 3-Photo Collage + Video Trigger */}
            <Reveal className="lg:col-span-6">
              <div className="grid h-full grid-cols-2 gap-4">
                <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-zinc-200 shadow-sm">
                  <img
                    src="/media/about-1-eicher-portrait.webp"
                    alt="Govinda Septic Tank Cleaners Eicher vacuum tanker outside residential property"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="group absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl bg-[#0b0b0c]/88 p-3 text-left text-white backdrop-blur-md transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eab308] text-[#0b0b0c]">
                      <Play className="h-4 w-4 fill-current" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#eab308]">
                        Watch our tank working
                      </p>
                    </div>
                  </button>
                </div>

                <div className="grid grid-rows-2 gap-4">
                  <div className="overflow-hidden rounded-2xl bg-zinc-200 shadow-sm">
                    <img
                      src="/media/about-2-ppe-crew.webp"
                      alt="Govinda Septic Tank Cleaners PPE-equipped technician crew"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-zinc-200 shadow-sm">
                    <img
                      src="/media/about-3-site-safety.webp"
                      alt="Safety-first drainage and septic team with helmets and vests"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Clean White Copy Card */}
            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-8 shadow-sm sm:p-11">
                <div>
                  <div className="grid grid-cols-3 gap-4 border-b border-black/10 pb-6">
                    <div>
                      <p className="text-2xl font-extrabold tracking-tight text-[#0b0b0c] sm:text-3xl">
                        20+
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#555760]">
                        Years in Hyderabad
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold tracking-tight text-[#0284c7] sm:text-3xl">
                        24/7
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#555760]">
                        365-Day Emergency
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold tracking-tight text-[#d97706] sm:text-3xl">
                        12+
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#555760]">
                        Twin-City Zones
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-4 text-base leading-relaxed text-[#555760]">
                    <p>
                      <strong className="font-semibold text-[#0b0b0c]">
                        Govinda Septic Tank Cleaners
                      </strong>{" "}
                      is one of the most trusted septic and non-hazardous pumping
                      teams across complete Hyderabad and Secunderabad. Based in{" "}
                      <strong className="font-semibold text-[#0b0b0c]">
                        Kokapet
                      </strong>
                      , our fleet serves homes, gated villas, apartments,
                      schools, and commercial sites around the clock.
                    </p>
                    <p>
                      We pair heavy and compact vacuum tankers with
                      high-pressure sewer jetters and trained PPE crews—so we
                      don&apos;t just empty your tank, we wash down the chamber
                      and leave your property spotless and odor-free.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6 pt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0b0b0c] underline decoration-[#eab308] decoration-2 underline-offset-4 transition-colors hover:text-[#d97706]"
                  >
                    <span>More about our standards</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-sm font-semibold text-[#0284c7] hover:underline"
                  >
                    Book your tanker now: {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Bento Section (#services) */}
      <section id="services" className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow-light">SERVICES</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="heading-display max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                Everything from emergency suction to sewer jetting
              </h2>
              <p className="max-w-sm text-base text-[#555760]">
                End-to-end non-hazardous pumping
              </p>
            </div>
          </Reveal>

          {/* Main Bento Container */}
          <Reveal delayMs={80}>
            <div className="mt-12 rounded-3xl border border-black/5 bg-white p-4 shadow-[0_20px_60px_rgba(11,11,12,0.06)] sm:p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Tall Visual Feature Card */}
                <div className="relative min-h-[400px] overflow-hidden rounded-2xl bg-[#0b0b0c] lg:col-span-5">
                  <img
                    src="/media/services-feature-villa.webp"
                    alt="Govinda vacuum septic cleaning truck servicing a villa property"
                    className="h-full w-full object-cover opacity-85"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#eab308]">
                      INSTANT QUOTE BY TANK SIZE &amp; LOCATION
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold leading-snug">
                      Tailored by tank capacity, locality &amp; hose reach
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      No confusing rate surprises. Call or WhatsApp with your
                      area and tank size for an upfront estimate before dispatch.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eab308] px-5 text-sm font-bold text-[#0b0b0c] transition-transform hover:-translate-y-0.5"
                      >
                        Get Instant Quote
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/services"
                        className="inline-flex h-11 items-center rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
                      >
                        All details
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right 2x4 Grid of 8 Services */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  {SERVICES.map((service) => (
                    <div
                      key={service.id}
                      className="flex flex-col justify-between rounded-2xl bg-[#f4f4f6] p-5 transition-colors hover:bg-[#ececf0]"
                    >
                      <div>
                        <h3 className="flex items-start gap-2.5 text-base font-bold text-[#0b0b0c]">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#eab308]" />
                          <span>{service.title}</span>
                        </h3>
                        <p className="mt-2 pl-4.5 text-sm leading-relaxed text-[#555760]">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Govinda Septic Tank Cleaners Field Operation Video"
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#0b0b0c] shadow-2xl ring-1 ring-white/15">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <p className="text-sm font-semibold">
                Govinda Mechanized Vacuum Tanker — Live Field Operation
              </p>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <video
              src="/media/tanker-working-bgm.mp4"
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
