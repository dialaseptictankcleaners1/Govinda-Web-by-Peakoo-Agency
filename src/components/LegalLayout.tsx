import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalLayout({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  lastUpdated,
  sections,
}: LegalLayoutProps) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        breadcrumb={[{ label: breadcrumbLabel }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-editorial max-w-4xl">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6 text-xs font-medium text-[#555760]">
            <span>Last Updated: {lastUpdated}</span>
            <span>
              Applicable to: {BUSINESS.name} ({BUSINESS.baseLocation})
            </span>
          </div>

          <div className="space-y-10">
            {sections.map((sec, idx) => (
              <article key={sec.heading}>
                <h2 className="text-xl font-extrabold text-[#0b0b0c] sm:text-2xl">
                  {idx + 1}. {sec.heading}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-[#555760]">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#f6f6f7] p-7 ring-1 ring-black/5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-[#0b0b0c]">
                Questions regarding this policy?
              </p>
              <p className="mt-1 text-sm text-[#555760]">
                Contact {BUSINESS.name} directly on {BUSINESS.phoneDisplay} (Call
                or WhatsApp).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eab308] px-5 text-sm font-bold text-[#0b0b0c]"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/"
                className="inline-flex h-11 items-center rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0b0b0c]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
