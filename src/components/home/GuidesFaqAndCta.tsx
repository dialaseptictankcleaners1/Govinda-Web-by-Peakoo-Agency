"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, Plus, X } from "lucide-react";
import { BUSINESS, GUIDES, HOME_FAQS, type GuideItem } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function GuidesFaqAndCta() {
  const [activeGuide, setActiveGuide] = useState<GuideItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* 3-Card Septic Care & Guides Section (Expandable Modals) */}
      <section id="guides" className="bg-[#f6f6f7] py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-light">SEPTIC CARE &amp; GUIDES</p>
                <h2 className="heading-display mt-3 max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                  Know before your tank overflows
                </h2>
              </div>

              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-fit items-center rounded-full border border-black/15 px-6 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#0b0b0c] hover:text-white"
              >
                Ask us on WhatsApp
              </a>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {GUIDES.map((guide, idx) => (
              <Reveal key={guide.id} delayMs={idx * 70}>
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="group flex h-full w-full flex-col text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-200">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284c7]">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug text-[#0b0b0c] group-hover:text-[#d97706]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555760]">
                    {guide.summary}
                  </p>
                  <span className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0b0b0c] underline decoration-[#eab308] decoration-2 underline-offset-4">
                    Read quick guide →
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky 2-Column FAQ Split (#faq) */}
      <section id="faq" className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Sticky Intro */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow-light">FAQ</p>
                <h2 className="heading-display mt-3 text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                  Questions &amp; answers
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#555760]">
                  Everything you need to know about our 24/7 Hyderabad septic
                  tankers and transparent quote process.
                </p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex h-12 items-center rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#0b0b0c] hover:text-white"
                >
                  Request an instant quote
                </Link>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-black/10 border-y border-black/10">
                {HOME_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-6">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-lg font-bold text-[#0b0b0c] sm:text-xl">
                          {item.q}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? "bg-[#0b0b0c] text-white"
                              : "border border-black/15 bg-white text-[#0b0b0c]"
                          }`}
                        >
                          {isOpen ? (
                            <X className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="mt-4 pr-10 text-base leading-relaxed text-[#555760]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Final Conversion Banner (#contact-cta) */}
      <section className="relative overflow-hidden bg-[#0b0b0c] py-28 text-white md:py-36">
        <img
          src="/media/cta-banner-tanker.webp"
          alt="Govinda septic vacuum tanker servicing a Hyderabad property"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0c]/85 via-[#0b0b0c]/80 to-[#0b0b0c]" />

        <div className="container-editorial relative z-10 flex flex-col items-center text-center">
          <p className="eyebrow-dark">24/7 EMERGENCY DISPATCH</p>
          <h2 className="heading-display mt-4 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            Need septic cleaning now? Dispatch is one call away.
          </h2>
          <p className="mt-5 max-w-xl text-base text-zinc-300 sm:text-lg">
            20+ years serving Kokapet, Kukatpally, Gachibowli, Madhapur,
            Secunderabad &amp; complete Telangana.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row">
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#eab308] px-8 text-base font-bold text-[#0b0b0c] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#facc15]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-white px-8 text-base font-bold text-[#0b0b0c] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              <Phone className="h-5 w-5" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-zinc-400">
            Open 24 Hours · 365 Days · Instant quote by tank size &amp; location
          </p>
        </div>
      </section>

      {/* Expandable Guide Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeGuide.title}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284c7]">
                  {activeGuide.category} · {activeGuide.readTime}
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold text-[#0b0b0c]">
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f4f6] text-[#0b0b0c] hover:bg-black hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] overflow-hidden rounded-2xl">
              <img
                src={activeGuide.image}
                alt={activeGuide.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 space-y-3 text-base leading-relaxed text-[#555760]">
              {activeGuide.content.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#f6f6f7] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
                Quick Checklist
              </p>
              <ul className="mt-3 space-y-2">
                {activeGuide.checklist.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#0b0b0c]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eab308] px-6 text-sm font-bold text-[#0b0b0c]"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-[#0b0b0c]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
