import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, TESTIMONIALS, TRUST_CARDS } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#f6f6f7] py-24 md:py-32">
      <div className="container-editorial">
        <Reveal>
          <p className="eyebrow-light">HOW IT WORKS</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="heading-display max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
              Five steps from your call to a spotless tank
            </h2>
            <p className="max-w-sm text-base text-[#555760]">
              Fast, transparent, and zero mess on your property
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 border-b border-black/10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 60}>
              <div className="flex flex-col">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-200 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-4 text-xs font-extrabold tracking-[0.14em] text-[#d97706]">
                  {item.step}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#0b0b0c]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555760]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustAndTestimonialsSection() {
  return (
    <>
      {/* Scroll-Stacking Trust Cards (#trust) */}
      <section id="trust" className="bg-[#f6f6f7] py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow-light">WHY TRUST US</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="heading-display max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                20+ years built on safety &amp; reliability
              </h2>
              <p className="max-w-sm text-base text-[#555760]">
                PPE protocols, 24/7 readiness, and clean non-hazardous disposal
              </p>
            </div>
          </Reveal>

          <div className="mt-12 space-y-6">
            {TRUST_CARDS.map((card, idx) => {
              const isDarkAccent = card.theme === "dark-accent";
              const isCharcoal = card.theme === "charcoal";
              const bgClass = isDarkAccent
                ? "bg-[#0c2d48] text-white"
                : isCharcoal
                  ? "bg-[#17171a] text-white"
                  : "bg-white text-[#0b0b0c] ring-1 ring-black/5";

              const eyebrowClass =
                isDarkAccent || isCharcoal
                  ? "text-[#eab308]"
                  : "text-[#0284c7]";

              const bodyClass =
                isDarkAccent || isCharcoal ? "text-zinc-200" : "text-[#555760]";

              return (
                <div
                  key={card.id}
                  style={{ top: `${96 + idx * 24}px` }}
                  className={`md:sticky rounded-3xl p-7 shadow-xl transition-transform sm:p-10 ${bgClass}`}
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p
                        className={`text-xs font-bold uppercase tracking-[0.14em] ${eyebrowClass}`}
                      >
                        {card.eyebrow}
                      </p>
                      <h3 className="heading-display mt-3 text-2xl font-extrabold sm:text-4xl">
                        {card.title}
                      </h3>
                      <p
                        className={`mt-4 max-w-xl text-base leading-relaxed ${bodyClass}`}
                      >
                        {card.description}
                      </p>
                      <div className="mt-6">
                        {card.ctaHref.startsWith("tel:") ? (
                          <a
                            href={card.ctaHref}
                            className="inline-flex items-center gap-2 text-sm font-bold underline decoration-[#eab308] decoration-2 underline-offset-4"
                          >
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        ) : (
                          <Link
                            href={card.ctaHref}
                            className="inline-flex items-center gap-2 text-sm font-bold underline decoration-[#eab308] decoration-2 underline-offset-4"
                          >
                            <span>{card.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-black/20 lg:col-span-5">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials Strip (#testimonials) */}
      <section id="testimonials" className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow-light">WORDS FROM HYDERABAD</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="heading-display max-w-2xl text-3xl font-extrabold text-[#0b0b0c] sm:text-5xl">
                Trusted by homeowners, villas &amp; schools
              </h2>
              <p className="max-w-sm text-base text-[#555760]">
                Clean pumping, polite crew, and zero mess left behind
              </p>
            </div>
          </Reveal>

          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-[#f6f6f7] shadow-sm ring-1 ring-black/5 sm:w-[340px]"
              >
                {/* Signature photo fading smoothly into quote panel */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.meta}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#f6f6f7] via-[#f6f6f7]/25 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between px-6 pb-7 pt-2">
                  <p className="text-sm font-medium leading-relaxed text-[#0b0b0c]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-black/10 pt-4">
                    <p className="text-sm font-bold text-[#0b0b0c]">
                      — {item.author}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0284c7]">
                      {item.meta}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
