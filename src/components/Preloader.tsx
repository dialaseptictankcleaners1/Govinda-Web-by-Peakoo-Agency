"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "@/data/business";

export function Preloader() {
  const [stage, setStage] = useState<"idle" | "sliding" | "done">("idle");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("govinda_preloader_seen")) {
        setStage("done");
        return;
      }
      sessionStorage.setItem("govinda_preloader_seen", "1");
    } catch {
      // Ignore storage errors in restricted modes
    }

    const t1 = window.setTimeout(() => setStage("sliding"), 420);
    const t2 = window.setTimeout(() => setStage("done"), 980);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#0b0b0c] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        stage === "sliding" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-2xl ring-4 ring-[#eab308]">
          <img
            src="/media/govinda-logo.webp"
            alt=""
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#eab308]">
          {BUSINESS.experience} · {BUSINESS.availability}
        </p>
        <p className="text-2xl font-bold tracking-tight text-white">
          {BUSINESS.name}
        </p>
      </div>
    </div>
  );
}
