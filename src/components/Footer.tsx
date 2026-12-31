import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { AREAS, BUSINESS } from "@/data/business";

export function Footer() {
  const firstHalfAreas = AREAS.slice(0, 6);
  const secondHalfAreas = AREAS.slice(6, 12);

  return (
    <footer className="relative overflow-hidden border-t border-black/10 bg-[#f6f6f7] text-[#0b0b0c]">
      <div className="container-editorial pb-24 pt-20 md:pb-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow ring-2 ring-[#eab308]">
                <img
                  src="/media/govinda-logo.webp"
                  alt="Govinda Septic Tank Cleaners"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight text-[#0b0b0c]">
                  GOVINDA
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#d97706]">
                  Septic Tank Cleaners
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#555760]">
              {BUSINESS.experience} serving homes, gated communities, schools, and
              commercial sites across Hyderabad and Secunderabad with mechanized
              non-hazardous vacuum pumping.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b0b0c] shadow-sm ring-1 ring-black/5">
              <Clock className="h-3.5 w-3.5 text-[#d97706]" />
              <span>{BUSINESS.availability}</span>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
              Pages
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#555760]">
              <li>
                <Link href="/about" className="hover:text-[#0b0b0c]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#0b0b0c]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/areas" className="hover:text-[#0b0b0c]">
                  All Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0b0b0c]">
                  Contact & Dispatch
                </Link>
              </li>
            </ul>
          </div>

          {/* Areas Col 1 */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
              West Hyderabad
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#555760]">
              {firstHalfAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="hover:text-[#0b0b0c]"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Col 2 */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
              Twin Cities & Belt
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#555760]">
              {secondHalfAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="hover:text-[#0b0b0c]"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 24/7 Dispatch Contact */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
              24/7 Dispatch
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#555760]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                <span>{BUSINESS.baseLocation}</span>
              </li>
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2.5 font-semibold text-[#0b0b0c] hover:text-[#d97706]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#d97706]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-medium text-[#0b0b0c] hover:text-[#16a34a]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>WhatsApp 24/7</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Agency Credits Bar */}
        <div className="mt-14 rounded-2xl bg-[#0b0b0c] px-6 py-5 pr-16 text-xs text-zinc-400 md:pr-20">
          <div className="grid grid-cols-1 items-center gap-4 text-center lg:grid-cols-[1fr_auto_1fr] lg:text-left">
            <p className="text-zinc-400">
              © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            </p>

            <div className="text-center">
              <span className="text-zinc-400">Designed &amp; Developed by: </span>
              <span className="font-bold text-[#eab308] transition-colors duration-200 hover:text-white cursor-default">
                Peakoo Agency
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 font-medium text-zinc-300 lg:justify-end">
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#eab308] hover:underline"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/disclaimer"
                className="hover:text-[#eab308] hover:underline"
              >
                Disclaimer
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-[#eab308] hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                href="/sitemap"
                className="hover:text-[#eab308] hover:underline"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
