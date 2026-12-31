import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import { AREAS, BUSINESS, SERVICES, buildWhatsAppUrl } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return {};

  return {
    title: area.seoTitle,
    description: area.seoDescription,
    alternates: { canonical: `/areas/${area.slug}/` },
    openGraph: {
      title: area.seoTitle,
      description: area.seoDescription,
      images: [area.image],
    },
  };
}

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) notFound();

  const areaSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.headline,
    description: area.seoDescription,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: BUSINESS.phoneDisplay,
    },
    areaServed: {
      "@type": area.slug === "telangana" ? "State" : "Place",
      name: area.slug === "telangana" ? "Telangana" : `${area.name}, Hyderabad`,
    },
  };

  const whatsappAreaHref = buildWhatsAppUrl(
    `Hello ${BUSINESS.name}, I need septic tank cleaning service in ${area.name}. Please share an instant quote.`
  );

  const otherAreas = AREAS.filter((a) => a.slug !== area.slug).slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaSchema) }}
      />

      <PageHeader
        eyebrow={area.region}
        title={area.headline}
        subtitle={area.summary}
        breadcrumb={[
          { label: "Service Areas", href: "/areas" },
          { label: area.name },
        ]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] overflow-hidden rounded-3xl bg-zinc-200 shadow-md">
              <img
                src={area.image}
                alt={area.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f6f6f7] px-4 py-1.5 text-xs font-bold text-[#0284c7]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{area.dispatchNote}</span>
            </div>

            <h2 className="heading-display mt-4 text-3xl font-extrabold text-[#0b0b0c] sm:text-4xl">
              24/7 vacuum tankers serving {area.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#555760]">
              With {BUSINESS.experience} of field experience across Hyderabad and
              Secunderabad, our crew brings sealed suction tankers and
              high-pressure sewer jetting right to your gate in {area.name}—day
              or night, 365 days a year.
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0b0b0c]">
                Key Pockets Covered Near {area.name}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {area.landmarks.map((lm) => (
                  <span
                    key={lm}
                    className="rounded-full bg-[#f4f4f6] px-3.5 py-1.5 text-xs font-semibold text-[#0b0b0c]"
                  >
                    {lm}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex h-13 items-center gap-2 rounded-full bg-[#eab308] px-7 text-sm font-bold text-[#0b0b0c] shadow"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={whatsappAreaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-bold text-[#0b0b0c] shadow"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp for {area.name} Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services available in this area */}
      <section className="bg-[#f6f6f7] py-20">
        <div className="container-editorial">
          <p className="eyebrow-light">AVAILABLE IN {area.name.toUpperCase()}</p>
          <h2 className="heading-display mt-2 text-3xl font-extrabold text-[#0b0b0c]">
            Services we dispatch to {area.name}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div
                key={s.id}
                className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
              >
                <h3 className="flex items-start gap-2 text-sm font-bold text-[#0b0b0c]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]" />
                  <span>{s.title}</span>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#555760]">
                  {s.shortDesc}
                </p>
              </div>
            ))}
          </div>

          {/* Local FAQs */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {area.localFaq.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
              >
                <h3 className="text-base font-bold text-[#0b0b0c]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555760]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Nearby / Other Hyderabad Corridors */}
          <div className="mt-14 border-t border-black/10 pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#555760]">
              Other Hyderabad &amp; Secunderabad Service Areas
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {otherAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/areas/${other.slug}`}
                  className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0b0b0c] ring-1 ring-black/10 hover:bg-[#0b0b0c] hover:text-white"
                >
                  {other.name}
                </Link>
              ))}
              <Link
                href="/areas"
                className="rounded-full bg-[#0b0b0c] px-4 py-2 text-xs font-semibold text-[#eab308]"
              >
                View all 12 areas →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
