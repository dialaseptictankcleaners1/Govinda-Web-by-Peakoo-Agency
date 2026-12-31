"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { AREAS, BUSINESS, SERVICES, buildWhatsAppUrl } from "@/data/business";

export function DispatchBuilder() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Kokapet");
  const [service, setService] = useState(SERVICES[0].title);
  const [tankSize, setTankSize] = useState("Residential / 3,000L–5,000L");
  const [urgency, setUrgency] = useState("Immediate / Emergency");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${BUSINESS.name},`,
      `I need a septic tank cleaning quote/dispatch:`,
      name.trim() ? `• Name: ${name.trim()}` : null,
      phone.trim() ? `• Callback Phone: ${phone.trim()}` : null,
      `• Location: ${area}, Hyderabad`,
      `• Service: ${service}`,
      `• Estimated Size: ${tankSize}`,
      `• Urgency: ${urgency}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 sm:p-10"
    >
      <p className="eyebrow-light">QUICK DISPATCH BUILDER</p>
      <h2 className="heading-display mt-2 text-2xl font-extrabold text-[#0b0b0c] sm:text-3xl">
        Get an instant WhatsApp quote
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#555760]">
        Select your locality and tank size below to open a pre-filled WhatsApp
        dispatch message directly with our team on {BUSINESS.phoneDisplay}.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dispatch-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Your Name
          </label>
          <input
            id="dispatch-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ramesh Reddy"
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="dispatch-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Your Mobile Number
          </label>
          <input
            id="dispatch-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +91 98490 XXXXX"
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="dispatch-area"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Hyderabad / Secunderabad Locality
          </label>
          <select
            id="dispatch-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          >
            {AREAS.map((a) => (
              <option key={a.slug} value={a.name}>
                {a.name}
              </option>
            ))}
            <option value="Other Hyderabad / Telangana Area">
              Other Hyderabad / Telangana Area
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dispatch-service"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Service Needed
          </label>
          <select
            id="dispatch-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dispatch-size"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Property / Tank Size
          </label>
          <select
            id="dispatch-size"
            value={tankSize}
            onChange={(e) => setTankSize(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          >
            <option value="Residential / 3,000L–5,000L">
              Residential / 3,000L–5,000L
            </option>
            <option value="Independent Villa / 5,000L–7,000L">
              Independent Villa / 5,000L–7,000L
            </option>
            <option value="Apartment / Commercial / 10,000L+">
              Apartment / Commercial / 10,000L+
            </option>
            <option value="Not sure — need guidance">
              Not sure — need guidance
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dispatch-urgency"
            className="block text-xs font-bold uppercase tracking-wider text-[#0b0b0c]"
          >
            Timing
          </label>
          <select
            id="dispatch-urgency"
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#f6f6f7] px-4 text-sm text-[#0b0b0c] outline-none focus:border-[#0284c7] focus:bg-white"
          >
            <option value="Immediate / Emergency">
              Immediate / Emergency (24/7)
            </option>
            <option value="Today">Today</option>
            <option value="Scheduled / Tomorrow or Later">
              Scheduled / Tomorrow or Later
            </option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex h-13 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 text-sm font-bold text-[#0b0b0c] shadow transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Send Quote Request on WhatsApp</span>
        </button>

        <a
          href={BUSINESS.phoneHref}
          className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#eab308] px-7 text-sm font-bold text-[#0b0b0c] shadow transition-transform hover:-translate-y-0.5"
        >
          <Phone className="h-4 w-4" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
      </div>
    </form>
  );
}
