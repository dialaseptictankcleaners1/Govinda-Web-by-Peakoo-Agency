import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, SERVICES } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Services | Vacuum Pumping, Sewer Jetting & Septic Cleaning",
  description:
    "Explore residential septic tank cleaning, apartment pumping, 24/7 emergency overflow response, high-pressure sewer jetting & non-hazardous sludge removal in Hyderabad.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPLETE SANITATION SERVICES"
        title="Residential, commercial & 24/7 emergency septic services."
        subtitle="Mechanized vacuum pumping, high-pressure sewer line jetting, and non-hazardous sludge disposal tailored to your tank size and Hyderabad locality."
        breadcrumb={[{ label: "Services" }]}
      />

      {/* Transparent Quote Guidance */}
      <section className="border-b border-black/5 bg-[#f6f6f7] py-14">
        <div className="container-editorial flex flex-col justify-between gap-6 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 md:flex-row md:items-center md:p-9">
          <div className="max-w-2xl">
            <p className="eyebrow-light">TRANSPARENT PRICING</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0b0b0c]">
              Instant quote by tank size &amp; location
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555760]">
              Rates depend on four practical factors: septic tank capacity
              (3,000L to 10,000L+), your Hyderabad/Secunderabad locality, total
              suction hose length from road parking, and whether high-pressure
              jetting is needed for blocked lines. Call or WhatsApp before
              dispatch for a clear upfront quote.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#eab308] px-6 text-sm font-bold text-[#0b0b0c]"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0b0b0c] px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Book now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Detailed 8 Services */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-editorial grid grid-cols-1 gap-7 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-3xl bg-[#f6f6f7] p-7 ring-1 ring-black/5 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-[0.14em] text-[#d97706]">
                    SERVICE {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0284c7]">
                    24/7 Available
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold text-[#0b0b0c]">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#555760] sm:text-base">
                  {service.fullDesc}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {service.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#0b0b0c]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
                <p className="text-xs font-medium text-[#555760]">
                  <strong className="text-[#0b0b0c]">Ideal for:</strong>{" "}
                  {service.idealFor}
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="text-xs font-bold uppercase tracking-wider text-[#0b0b0c] underline decoration-[#eab308] decoration-2 underline-offset-4"
                >
                  Book now →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
