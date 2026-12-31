import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS, FLEET } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About Us | 20+ Years Septic Tank Cleaners in Hyderabad",
  description:
    "Learn about Govinda Septic Tank Cleaners—20+ years serving Hyderabad & Secunderabad from Kokapet with PPE-equipped crews, vacuum tankers, and 24/7 non-hazardous pumping.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT GOVINDA SEPTIC TANK CLEANERS"
        title="20+ years of clean, mechanized septic care in Hyderabad."
        subtitle="Based in Kokapet and operating 24 hours a day, 365 days a year—we combine heavy-duty vacuum tankers, high-pressure jetters, and PPE-equipped technicians."
        breadcrumb={[{ label: "About Us" }]}
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow-light">OUR MISSION &amp; ROOTS</p>
            <h2 className="heading-display mt-3 text-3xl font-extrabold text-[#0b0b0c] sm:text-4xl">
              Dependable sanitation without mess, delays, or shortcuts
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555760]">
              <p>
                For over two decades,{" "}
                <strong className="text-[#0b0b0c]">{BUSINESS.name}</strong> has
                helped independent homes, gated villas, apartment associations,
                schools, hospitals, and commercial facilities across Hyderabad and
                Secunderabad keep their septic systems hygienic and trouble-free.
              </p>
              <p>
                From our dispatch base in{" "}
                <strong className="text-[#0b0b0c]">
                  {BUSINESS.baseLocation}
                </strong>
                , our trucks reach neighborhoods across West, North, Central, and
                East Hyderabad via the Outer Ring Road and main arterial
                corridors—day or night.
              </p>
            </div>

            <ul className="mt-7 space-y-3">
              {[
                "20+ years of hands-on Hyderabad & Secunderabad field expertise",
                "Mechanized suction & high-pressure jetting—minimal disruption",
                "Trained crew wearing helmets, high-vis vests & protective gloves",
                "Strictly non-hazardous residential & commercial wastewater pumping",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-[#0b0b0c]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0284c7]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/media/about-2-ppe-crew.webp"
                alt="Govinda Septic Tank Cleaners safety-geared crew"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/media/hero-1-heavy-tanker.webp"
                alt="Heavy-duty Govinda sewerage and septic vacuum truck"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-2 overflow-hidden rounded-2xl bg-black">
              <video
                src="/media/tanker-working-bgm.mp4"
                controls
                playsInline
                poster="/media/hero-3-compact-tanker.webp"
                className="max-h-72 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f7] py-20 md:py-28">
        <div className="container-editorial">
          <p className="eyebrow-light">OUR EQUIPMENT &amp; STANDARDS</p>
          <h2 className="heading-display mt-3 max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-4xl">
            Every vehicle &amp; safety protocol ready for the job
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FLEET.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284c7]">
                    {item.tag}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0b0b0c]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555760]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0b0b0c] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-8 w-8 shrink-0 text-[#eab308]" />
              <div>
                <h3 className="text-xl font-bold">
                  Need urgent or scheduled septic pumping?
                </h3>
                <p className="mt-1 text-sm text-zinc-300">
                  Talk directly with our Kokapet dispatch team—available 24/7.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#eab308] px-6 text-sm font-bold text-[#0b0b0c]"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/areas"
                className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore 12 Areas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
