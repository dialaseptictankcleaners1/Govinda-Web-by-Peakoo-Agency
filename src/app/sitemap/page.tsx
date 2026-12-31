import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { AREAS, BUSINESS } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Complete directory of pages, Hyderabad & Secunderabad service area guides, and legal resources for Govinda Septic Tank Cleaners.",
  alternates: { canonical: "/sitemap/" },
};

export default function HtmlSitemapPage() {
  const mainLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "All Service Areas", href: "/areas/" },
    { label: "Contact & Quick Dispatch Builder", href: "/contact/" },
  ];

  const legalLinks = [
    { label: "Terms & Conditions", href: "/terms-and-conditions/", external: false },
    { label: "Disclaimer", href: "/disclaimer/", external: false },
    { label: "Privacy Policy", href: "/privacy-policy/", external: false },
    { label: "XML Sitemap (Search Engines)", href: "/sitemap.xml", external: true },
  ];

  return (
    <>
      <PageHeader
        eyebrow="SITE DIRECTORY"
        title="Sitemap"
        subtitle="Browse every page, service area guide, and legal resource available on Govinda Septic Tank Cleaners."
        breadcrumb={[{ label: "Sitemap" }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-editorial grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Main Pages */}
          <div className="rounded-3xl bg-[#f6f6f7] p-7 ring-1 ring-black/5">
            <p className="eyebrow-light">MAIN PAGES</p>
            <ul className="mt-5 space-y-3 text-sm font-semibold text-[#0b0b0c]">
              {mainLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#d97706] hover:underline"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#555760]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 12 Local SEO Areas */}
          <div className="rounded-3xl bg-[#f6f6f7] p-7 ring-1 ring-black/5">
            <p className="eyebrow-light">12 SERVICE AREAS</p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm font-semibold text-[#0b0b0c] sm:grid-cols-2">
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}/`}
                    className="inline-flex items-center gap-1 hover:text-[#d97706] hover:underline"
                  >
                    <span>{area.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#555760]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Technical */}
          <div className="rounded-3xl bg-[#f6f6f7] p-7 ring-1 ring-black/5">
            <p className="eyebrow-light">LEGAL &amp; INDEXING</p>
            <ul className="mt-5 space-y-3 text-sm font-semibold text-[#0b0b0c]">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#d97706] hover:underline"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#555760]" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#d97706] hover:underline"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#555760]" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-black/10 pt-5">
              <p className="text-xs text-[#555760]">24/7 Emergency Dispatch</p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#0b0b0c] hover:text-[#d97706]"
              >
                <Phone className="h-4 w-4 text-[#d97706]" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
