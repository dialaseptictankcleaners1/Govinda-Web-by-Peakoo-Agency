import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { AREAS, BUSINESS } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Service Areas | Hyderabad, Secunderabad & Telangana",
  description:
    "24/7 septic tank cleaning across Kukatpally, Miyapur, Gachibowli, LB Nagar, Uppal, Kokapet, Lingampally, Kondapur, Narsingi, Secunderabad, Madhapur & Telangana.",
  alternates: { canonical: "/areas/" },
};

export default function AreasHubPage() {
  return (
    <>
      <PageHeader
        eyebrow="24/7 COVERAGE ACROSS TELANGANA"
        title="Serving complete Hyderabad, Secunderabad & ORR corridors."
        subtitle="Dispatched from our Kokapet yard 365 days a year. Choose your locality below for localized landmarks, FAQs, and immediate tanker booking."
        breadcrumb={[{ label: "Service Areas" }]}
      />

      <section className="bg-[#f6f6f7] py-20 md:py-28">
        <div className="container-editorial grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area, idx) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                <img
                  src={area.image}
                  alt={area.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0b0b0c]/85 px-3 py-1 text-[11px] font-bold tracking-wider text-[#eab308]">
                  {String(idx + 1).padStart(2, "0")} · 24/7
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0284c7]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{area.region}</span>
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#0b0b0c]">
                    {area.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#555760]">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4 text-xs font-bold text-[#0b0b0c] group-hover:text-[#d97706]">
                  <span>View {area.name} service page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="container-editorial mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#0b0b0c] p-8 text-white sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-dark">OUTSIDE THESE AREAS?</p>
            <h2 className="mt-2 text-2xl font-extrabold">
              We serve all Greater Hyderabad &amp; Telangana highways
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              Call {BUSINESS.phoneDisplay} for immediate tanker availability in
              your colony or Mandal.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#eab308] px-6 text-sm font-bold text-[#0b0b0c]"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
