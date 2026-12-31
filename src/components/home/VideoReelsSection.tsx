"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { REELS } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function VideoReelsSection() {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [unmutedKey, setUnmutedKey] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const unmutedKeyRef = useRef<string | null>(null);

  unmutedKeyRef.current = unmutedKey;

  const isPaused = hoveredKey !== null || unmutedKey !== null;

  // Play only cards near/inside the viewport so fewer decoders run at once
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cardKey = entry.target.getAttribute("data-reel-key");
          if (!cardKey) continue;
          const vid = videoRefs.current[cardKey];
          if (!vid) continue;

          if (entry.isIntersecting) {
            if (vid.paused) {
              void vid.play().catch(() => {});
            }
          } else if (unmutedKeyRef.current !== cardKey && !vid.paused) {
            vid.pause();
          }
        }
      },
      { root: null, rootMargin: "140px", threshold: 0.01 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const muteAllExcept = (keepKey: string | null) => {
    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (!vid) return;
      if (key !== keepKey) {
        vid.muted = true;
      }
    });
  };

  const handleToggleSound = (cardKey: string) => {
    const vid = videoRefs.current[cardKey];
    if (!vid) return;

    if (unmutedKey === cardKey) {
      vid.muted = true;
      setUnmutedKey(null);
      return;
    }

    muteAllExcept(cardKey);
    vid.muted = false;
    void vid.play().catch(() => {
      vid.muted = true;
    });
    setUnmutedKey(cardKey);
  };

  const handleMouseEnter = (cardKey: string) => {
    setHoveredKey(cardKey);
    const vid = videoRefs.current[cardKey];
    if (vid && vid.paused) {
      void vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = (cardKey: string) => {
    setHoveredKey((prev) => (prev === cardKey ? null : prev));
  };

  const duplicatedReels = [...REELS, ...REELS];

  return (
    <section id="reels" className="overflow-hidden bg-white py-24 md:py-28">
      <div className="container-editorial text-center">
        <Reveal>
          <p className="eyebrow-light">FIELD OPERATIONS &amp; REELS</p>
          <h2 className="heading-display mx-auto mt-3 max-w-3xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
            Real Operations <span className="text-[#d97706]">In Motion</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#555760] sm:text-base">
            Watch our real septic tankers, high-pressure jetters, and PPE crews
            working across Hyderabad. Hover to pause or click any reel to listen
            with sound.
          </p>
        </Reveal>
      </div>

      {/* GPU-composited seamless scrolling vertical reels strip */}
      <div className="relative mt-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-white to-transparent md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-white to-transparent md:block" />

        <div
          className={`animate-reels-marquee gap-5 px-4 py-3 ${
            isPaused ? "reels-paused" : ""
          }`}
        >
          {duplicatedReels.map((reel, idx) => {
            const cardKey = `${reel.id}-${idx < REELS.length ? "a" : "b"}`;
            const isActive = hoveredKey === cardKey || unmutedKey === cardKey;
            const isUnmuted = unmutedKey === cardKey;

            return (
              <div
                key={cardKey}
                ref={(el) => {
                  cardRefs.current[cardKey] = el;
                }}
                data-reel-key={cardKey}
                onMouseEnter={() => handleMouseEnter(cardKey)}
                onMouseLeave={() => handleMouseLeave(cardKey)}
                onClick={() => handleToggleSound(cardKey)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggleSound(cardKey);
                  }
                }}
                aria-label={`${reel.title} — click to ${
                  isUnmuted ? "mute" : "unmute"
                } video`}
                className={`group relative aspect-[9/16] w-[230px] shrink-0 cursor-pointer overflow-hidden rounded-3xl bg-[#0b0b0c] transition-transform duration-200 will-change-transform sm:w-[260px] ${
                  isActive
                    ? "scale-[1.03] shadow-2xl ring-4 ring-[#eab308]"
                    : "shadow-md ring-1 ring-black/10"
                }`}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[cardKey] = el;
                  }}
                  src={reel.src}
                  loop
                  muted={!isUnmuted}
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  preload={idx < REELS.length ? "auto" : "metadata"}
                  className="h-full w-full object-cover"
                />

                {/* Lightweight contrast gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85" />

                {/* Top Row: REEL Pill + Speaker Toggle (no expensive backdrop-blur over video) */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    REEL
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                      isUnmuted
                        ? "bg-[#eab308] text-[#0b0b0c]"
                        : "bg-black/75 text-white group-hover:bg-black/90"
                    }`}
                  >
                    {isUnmuted ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-left text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#eab308]">
                    {reel.tag}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug">
                    {reel.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
