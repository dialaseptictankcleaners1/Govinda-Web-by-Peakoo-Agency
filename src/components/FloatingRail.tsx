"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function FloatingRail() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0b0b0c] text-white shadow-lg ring-1 ring-white/15 transition-transform hover:-translate-y-0.5 cursor-pointer sm:h-11 sm:w-11"
        >
          <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      )}

      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        title={`Call ${BUSINESS.phoneDisplay}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eab308] text-[#0b0b0c] shadow-lg ring-2 ring-white/80 transition-transform hover:-translate-y-0.5 sm:h-12 sm:w-12"
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/80 transition-transform hover:-translate-y-0.5 sm:h-12 sm:w-12"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
  );
}
