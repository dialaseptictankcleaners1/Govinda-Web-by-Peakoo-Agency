import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PageHeader } from "@/components/PageHeader";
import { DispatchBuilder } from "@/components/DispatchBuilder";

export const metadata: Metadata = {
  title: "Contact & 24/7 Dispatch | +91 83092 21248",
  description:
    "Call or WhatsApp Govinda Septic Tank Cleaners on +91 83092 21248 for 24/7 emergency septic cleaning across Kokapet, Kukatpally, Gachibowli, Madhapur, Secunderabad & Hyderabad.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="24/7 EMERGENCY & SCHEDULED DISPATCH"
        title="Book a septic tanker in under 60 seconds."
        subtitle="Call or message us directly on +91 83092 21248—available 24 hours a day, 365 days a year across Hyderabad & Secunderabad."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="bg-[#f6f6f7] py-20 md:py-28">
        <div className="container-editorial grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#0b0b0c] p-8 text-white shadow-xl">
              <p className="eyebrow-dark">DIRECT HOTLINE (CALL &amp; WHATSAPP)</p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-3 block text-3xl font-extrabold tracking-tight text-white hover:text-[#eab308] sm:text-4xl"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Speak directly with our Kokapet dispatch coordinator for an
                instant quote based on your tank capacity, locality, and hose
                distance.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#eab308] text-sm font-bold text-[#0b0b0c] hover:bg-[#facc15]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now: {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-[#0b0b0c] hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp 24/7</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284c7]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0c]">
                    Dispatch Base &amp; Coverage
                  </p>
                  <p className="mt-1 text-sm text-[#555760]">
                    Based in {BUSINESS.baseLocation}. Serving Kukatpally,
                    Miyapur, Gachibowli, LB Nagar, Uppal, Kokapet, Lingampally,
                    Kondapur, Narsingi, Secunderabad, Madhapur &amp; Telangana.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-black/5 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d97706]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0c]">
                    Working Hours
                  </p>
                  <p className="mt-1 text-sm text-[#555760]">
                    {BUSINESS.availability} (including Sundays &amp; public
                    holidays)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-black/5 pt-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0284c7]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0c]">
                    Experience &amp; Scope
                  </p>
                  <p className="mt-1 text-sm text-[#555760]">
                    {BUSINESS.experience} in {BUSINESS.serviceScope}.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Dispatch Builder */}
          <div className="lg:col-span-7">
            <DispatchBuilder />
          </div>
        </div>
      </section>
    </>
  );
}
