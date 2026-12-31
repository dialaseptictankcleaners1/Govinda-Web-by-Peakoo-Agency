"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { AREAS, BUSINESS } from "@/data/business";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const navBg =
    !isHome || scrolled || mobileOpen
      ? "bg-[#0b0b0c]/95 backdrop-blur-md border-b border-white/10"
      : "bg-gradient-to-b from-black/75 via-black/35 to-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="container-editorial flex h-20 items-center justify-between md:h-24">
        {/* Left Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3.5 focus:outline-none"
        >
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md ring-2 ring-[#eab308]/90 transition-transform group-hover:scale-105 md:h-[70px] md:w-[70px]">
            <img
              src="/media/govinda-logo.webp"
              alt="Govinda Septic Tank Cleaners Logo"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center leading-none text-white">
            <span className="text-lg font-extrabold tracking-tight text-[#eab308] md:text-xl">
              GOVINDA
            </span>
            <span className="mt-1 text-xs font-semibold tracking-wide text-white/90 md:text-[13px]">
              Septic Tank Cleaners
            </span>
          </div>
        </Link>

        {/* Center Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <Link
            href="/about"
            className="text-sm font-medium text-white/85 transition-colors hover:text-white"
          >
            About
          </Link>
          <Link
            href="/services"
            className="text-sm font-medium text-white/85 transition-colors hover:text-white"
          >
            Services
          </Link>

          {/* Areas Mega Menu */}
          <div className="relative" ref={megaRef}>
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className="flex items-center gap-1.5 text-sm font-medium text-white/85 transition-colors hover:text-white cursor-pointer"
            >
              Areas
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#eab308]" : ""
                }`}
              />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 top-full mt-4 w-[620px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#17171a] p-6 shadow-2xl">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#eab308]">
                      24/7 Service Coverage
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Hyderabad, Secunderabad & Telangana
                    </p>
                  </div>
                  <Link
                    href="/areas"
                    className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#eab308] hover:text-black"
                  >
                    View all areas →
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="rounded-xl px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-[#eab308]"
                    >
                      <span className="font-medium">{area.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="text-sm font-medium text-white/85 transition-colors hover:text-white"
          >
            Contact
          </Link>
        </nav>

        {/* Right Primary Pill CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eab308] px-5 text-sm font-bold text-[#0b0b0c] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#facc15]"
          >
            <Phone className="h-4 w-4" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0b0c] px-5 pb-7 pt-4 md:hidden">
          <div className="flex flex-col space-y-1">
            <Link
              href="/about"
              className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
            >
              About
            </Link>
            <Link
              href="/services"
              className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
            >
              Services
            </Link>
            <Link
              href="/areas"
              className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
            >
              Service Areas (12 Locations)
            </Link>
            <Link
              href="/contact"
              className="rounded-xl px-3 py-3 text-base font-medium text-white hover:bg-white/5"
            >
              Contact & Dispatch
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#eab308] text-sm font-bold text-[#0b0b0c]"
            >
              <Phone className="h-4 w-4" />
              Call 24/7
            </a>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#25D366] text-sm font-bold text-[#0b0b0c]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
