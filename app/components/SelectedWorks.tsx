"use client";

import Link from "next/link";

interface CaseStudy {
  id: string;
  tagLeft: string;
  tagRight: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  href: string | null;
  external?: boolean;
  deploying?: boolean;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "feral",
    tagLeft: "FULL-STACK COMMERCE",
    tagRight: "FERAL",
    title: "Feral",
    subtitle:
      "High-Velocity Apparel Storefront, Drop Architecture & Live Inventory",
    image: "/feral.png",
    imageAlt: "Feral e-commerce storefront preview",
    href: "https://feralbd.com",
    external: true,
  },
  {
    id: "untamed",
    tagLeft: "COMMERCE ENGINE",
    tagRight: "UNTAMED",
    title: "Untamed",
    subtitle:
      "Full-Fledged Commerce Platform, Variant Matrix & Checkout Pipeline",
    image: "/untamed.png",
    imageAlt: "Untamed e-commerce storefront preview",
    href: "https://untamedlifts.com",
    external: true,
  },
  {
    id: "rasta",
    tagLeft: "NEXT.JS + POSTGRES",
    tagRight: "RASTA",
    title: "Rasta",
    subtitle:
      "Editorial Streetwear Storefront, Cart State & Order Operations",
    image: "/rasta.png",
    imageAlt: "Rasta e-commerce storefront preview",
    href: "https://rastaaa.com",
    external: true,
  },
  {
    id: "heliox",
    tagLeft: "CLOUDFLARE D1 · QUEUED",
    tagRight: "HELIOX",
    title: "Heliox",
    subtitle:
      "Performance-Driven E-Commerce Flagship, Catalog & Checkout Flow",
    image: "/heliox.png",
    imageAlt: "Heliox e-commerce storefront preview",
    href: null,
    deploying: true,
  },
];

export default function SelectedWorks() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-gradient-to-b from-[#A9CFE9] via-[#C3DFF2] to-[#EAF4FB] px-6 pt-24 pb-20 sm:px-12 lg:px-20 text-[#16242F]"
    >
      {/* soft decorative orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-[400px] w-[400px] rounded-full bg-white/40 blur-3xl" />
        <div className="absolute bottom-10 -left-24 h-[320px] w-[320px] rounded-full bg-[#7FBBE4]/25 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1320px]">
        {/* ---------- Header ---------- */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#16242F]/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3 py-1 text-[9px] font-semibold tracking-[0.3em] uppercase text-[#16242F]/65 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E84855]" />
              02 / Selected E-Commerce Builds
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#0F1B25]">
              Selected{" "}
              <span className="bg-gradient-to-r from-[#1F6FB2] to-[#4A9EDB] bg-clip-text text-transparent">
                Works
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#16242F]/65">
            Full-fledged e-commerce storefronts engineered end-to-end by
            Renbyte—combining editorial UI craft, stateful carts, live
            inventory, and checkout flows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          {CASE_STUDIES.map((item, index) => {
            const cardBody = (
              <>
                {/* ---------- Atmospheric sky frame ---------- */}
                <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 bg-gradient-to-br from-[#DCEAF6] via-[#B8D2E8] to-[#8FB6D9] p-2.5 sm:p-3 shadow-[0_20px_44px_-16px_rgba(23,68,110,0.4)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_64px_-18px_rgba(23,68,110,0.5)]">
                  {/* Soft cloud highlights & sky depth layers */}
                  <div className="pointer-events-none absolute -top-10 -left-10 h-44 w-64 rounded-full bg-white/55 blur-2xl transition-transform duration-700 group-hover:translate-x-2" />
                  <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-60 rounded-full bg-[#EBF4FC]/50 blur-2xl transition-transform duration-700 group-hover:-translate-x-2" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.45),transparent_62%)]" />

                  {/* ---------- Browser window ---------- */}
                  <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-[#0D131A] shadow-[inset_0_2px_12px_rgba(0,0,0,0.35)]">
                    {/* Chrome bar */}
                    <div className="relative z-30 flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#121A24] px-3.5 py-2.5 sm:px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/90" />
                      </div>

                      <span className="hidden min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[8px] tracking-[0.08em] text-white/50 sm:flex">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-2.5 w-2.5 shrink-0 fill-none stroke-current"
                          strokeWidth="2.5"
                        >
                          <rect x="4" y="10" width="16" height="10" rx="2" />
                          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                        </svg>
                        <span className="truncate">
                          {item.href
                            ? item.href.replace("https://", "")
                            : "renbyte.build/heliox"}
                        </span>
                      </span>

                      {/* Deployment status badge */}
                      {item.deploying && (
                        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-mono text-[7px] font-semibold tracking-[0.2em] uppercase text-amber-300 sm:ml-0">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
                          </span>
                          Deploying
                        </span>
                      )}
                    </div>

                    {/* Viewport — full screenshot, never cropped */}
                    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#0D131A]">
                      {/* subtle checker backdrop so letterboxing looks intentional */}
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-[0.15]"
                        style={{
                          backgroundImage:
                            "linear-gradient(45deg,#1A2532 25%,transparent 25%),linear-gradient(-45deg,#1A2532 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#1A2532 75%),linear-gradient(-45deg,transparent 75%,#1A2532 75%)",
                          backgroundSize: "18px 18px",
                          backgroundPosition: "0 0,0 9px,9px -9px,-9px 0",
                        }}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(127,187,228,0.08),transparent_70%)]" />

                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="relative h-full w-full object-contain object-top transition-transform duration-700 group-hover:scale-[1.02]"
                      />

                      {/* legibility gradients */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />

                      {/* overlaid tags */}
                      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-3.5 sm:p-4">
                        <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[8px] font-semibold tracking-[0.22em] uppercase text-white/90 backdrop-blur-md">
                          {item.tagLeft}
                        </span>
                        <span className="rounded-full bg-white/95 px-3 py-1 text-[8px] font-semibold tracking-[0.22em] uppercase text-[#14191F] shadow-sm backdrop-blur-md">
                          {item.tagRight}
                        </span>
                      </div>

                      {/* deployment progress hairline (heliox only) */}
                      {item.deploying && (
                        <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] overflow-hidden bg-white/10">
                          <div className="h-full w-1/3 animate-[deployslide_1.8s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-amber-400 to-[#FF6B7A]" />
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between p-3.5 font-mono text-[8px] tracking-[0.25em] uppercase text-white/70 sm:p-4">
                        <span>RENBYTE COMMERCE</span>
                        <span>0{index + 1}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ---------- Meta row ---------- */}
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-[#0F1B25] transition-colors duration-200 group-hover:text-[#1F6FB2]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#16242F]/65">
                      {item.subtitle}
                    </p>
                  </div>
                  {item.href ? (
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#16242F]/15 bg-white/70 text-sm text-[#16242F]/70 backdrop-blur transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#1F6FB2] group-hover:bg-[#1F6FB2] group-hover:text-white">
                      ↗
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full border border-amber-500/25 bg-amber-400/10 px-2.5 py-1 font-mono text-[8px] font-semibold tracking-[0.2em] uppercase text-amber-600">
                      Coming Soon
                    </span>
                  )}
                </div>
              </>
            );

            if (!item.href) {
              return (
                <div
                  key={item.id}
                  aria-disabled="true"
                  className="group flex flex-col cursor-default select-none"
                >
                  {cardBody}
                </div>
              );
            }

            if (item.external) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col focus:outline-none"
                >
                  {cardBody}
                </a>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex flex-col focus:outline-none"
              >
                {cardBody}
              </Link>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#16242F]/15 bg-white/75 px-7 py-3 text-[9px] font-semibold tracking-[0.25em] uppercase text-[#16242F] backdrop-blur-md shadow-[0_10px_28px_-14px_rgba(23,68,110,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(23,68,110,0.45)] active:scale-[0.98]"
          >
            <span>VIEW ALL PROJECTS</span>
            <span>↓</span>
          </Link>
        </div>
      </div>

      {/* keyframes for the deployment progress hairline */}
      <style jsx global>{`
        @keyframes deployslide {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }
      `}</style>
    </section>
  );
}
