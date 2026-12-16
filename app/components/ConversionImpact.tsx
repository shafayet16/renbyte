"use client";

const CONVERSION_KPIS = [
  {
    label: "CHECKOUTS SAVED",
    value: "+35.3%",
    detail:
      "More completed orders when checkout feels effortless—no surprise fees, no forced accounts, and zero friction.",
    footerLeft: "BAYMARD RESEARCH",
    footerRight: "70% Carts Abandoned",
    dotColor: "bg-emerald-500",
  },
  {
    label: "INSTANT MOBILE SPEED",
    value: "+8.4% / 0.1s",
    detail:
      "Every tenth of a second faster on mobile lifts sales by 8.4%—keeping impatient phone buyers locked in.",
    footerLeft: "GOOGLE & DELOITTE",
    footerRight: "3× Sales at 1s",
    dotColor: "bg-cyan-500",
  },
  {
    label: "BIGGER BASKETS",
    value: "+35% AOV",
    detail:
      "Smart pairings and curated bundles turn single-item browsers into bigger orders—up to 31% of store revenue.",
    footerLeft: "RETAIL BENCHMARK",
    footerRight: "4.6× Buyer Lift",
    dotColor: "bg-amber-500",
  },
  {
    label: "PROVEN STORE LIFTS",
    value: "+50% Sales",
    detail:
      "Brands like Zitmaxx Wonen (+50.2% conversions, +98.7% mobile revenue) and Rakuten (+53.4% per visitor) proved what real craft does.",
    footerLeft: "VERIFIED WINS",
    footerRight: "+98.7% Mobile Rev",
    dotColor: "bg-indigo-500",
  },
];

export default function ConversionImpact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#E5F1FA_0%,#EBF3F8_24%,#F1F3F2_58%,#F6F4EE_100%)] px-6 pt-14 pb-20 sm:px-12 lg:px-20 text-[#1A2026]"
    >
      {/* top atmospheric veil & soft sky-to-alabaster orbs matching SelectedWorks */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#E5F1FA] via-[#E5F1FA]/55 to-transparent" />
        <div className="absolute -top-24 left-1/2 h-[300px] w-[720px] -translate-x-1/2 rounded-full bg-white/45 blur-3xl" />
        <div className="absolute bottom-0 -right-24 h-[360px] w-[420px] rounded-full bg-[#EFE8D5]/55 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#16242F]/8 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#1A2026]/55">
              03 / WHY GREAT CRAFT PAYS
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#14191F]">
              Turn Existing Traffic Into Serious Revenue
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#1A2026]/65">
            Great storefronts don&apos;t just look sharp—they earn trust in a
            blink, keep mobile shoppers moving, and turn casual clicks into
            loyal buyers without buying another dollar of ads.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONVERSION_KPIS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_32px_-14px_rgba(23,68,110,0.16)] backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between text-[8px] font-semibold tracking-[0.22em] uppercase text-[#1A2026]/55">
                  <span>{item.label}</span>
                  <span className={`h-2 w-2 rounded-full ${item.dotColor}`} />
                </div>
                <p className="mt-3 font-serif text-3xl text-[#14191F]">
                  {item.value}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#1A2026]/65">
                  {item.detail}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1A2026]/10 pt-3 font-mono text-[8px] uppercase text-[#1A2026]/55">
                <span>{item.footerLeft}</span>
                <span className="font-semibold text-[#14191F]">
                  {item.footerRight}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#12161B] p-6 text-white shadow-[0_20px_48px_-16px_rgba(18,22,27,0.32)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] uppercase text-white/60">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2">
                WHAT HAPPENS WHEN YOUR STORE MATCHES YOUR PRODUCT
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[8px] tracking-[0.2em] uppercase">
              <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-white/75">
                SAME TRAFFIC · BIGGER WINS
              </span>
              <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                ● REAL RETAIL DATA
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#171C23] p-5 lg:col-span-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.25em] uppercase text-white/45">
                    COMPOUNDING STOREFRONT LIFT
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-white">
                    Faster Pages, Smoother Checkout, Higher Orders
                  </h3>
                </div>
                <div className="text-right font-mono">
                  <span className="text-sm font-semibold text-emerald-400">
                    2% → 3% = +50%
                  </span>
                  <p className="text-[8px] uppercase text-white/40">
                    PURE REVENUE COMPOUNDING
                  </p>
                </div>
              </div>

              <div className="my-6 h-36 w-full">
                <svg
                  viewBox="0 0 600 140"
                  className="h-full w-full overflow-visible"
                >
                  <defs>
                    <linearGradient
                      id="renbyteWaveFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="0"
                    y1="35"
                    x2="600"
                    y2="35"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="0"
                    y1="75"
                    x2="600"
                    y2="75"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="0"
                    y1="115"
                    x2="600"
                    y2="115"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 0 112 C 90 105, 130 62, 220 72 C 300 80, 340 34, 430 40 C 500 45, 550 22, 600 18 L 600 135 L 0 135 Z"
                    fill="url(#renbyteWaveFill)"
                  />
                  <path
                    d="M 0 112 C 90 105, 130 62, 220 72 C 300 80, 340 34, 430 40 C 500 45, 550 22, 600 18"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.5"
                  />
                  <circle cx="430" cy="40" r="4" fill="#34D399" />
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4 font-mono">
                <div>
                  <p className="text-[8px] uppercase text-white/45">
                    STORE REVENUE LIFT
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    +10% to 35%
                  </p>
                </div>
                <div>
                  <p className="text-[8px] uppercase text-white/45">
                    ONE-TAP WALLET LIFT
                  </p>
                  <p className="mt-1 text-base font-semibold text-cyan-300">
                    Up to +50%
                  </p>
                </div>
                <div>
                  <p className="text-[8px] uppercase text-white/45">
                    CHECKOUT UX GAIN
                  </p>
                  <p className="mt-1 text-base font-semibold text-emerald-300">
                    +35.3% Sales
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#171C23] p-5 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.2em] uppercase text-white/50">
                  <span>WHY BUYERS STAY</span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                    STANDOUT EDGE
                  </span>
                </div>

                <div className="mt-4 space-y-3 border-b border-white/10 pb-4 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">
                      1-Sec vs. 5-Sec Load
                    </span>
                    <span className="font-mono text-emerald-400">
                      3× More Buyers
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">
                      Bounce Past 3s on Mobile
                    </span>
                    <span className="font-mono text-white/90">
                      53% Walk Away
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">
                      Repeat Buyer Conversion
                    </span>
                    <span className="font-mono text-cyan-300">
                      7.0% vs. 4.4%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">
                      Upsell &amp; Rec Revenue
                    </span>
                    <span className="font-mono text-amber-300">
                      Up to 31% Rev
                    </span>
                  </div>
                </div>

                <blockquote className="mt-4 text-[11px] italic leading-relaxed text-white/75">
                  &ldquo;When a storefront feels effortless and fast, customers
                  trust the brand on sight—and coming back for more feels
                  natural.&rdquo;
                  <footer className="mt-1.5 not-italic font-mono text-[8px] uppercase text-white/45">
                    — THE STANDOUT STOREFRONT EFFECT
                  </footer>
                </blockquote>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[8px] uppercase text-white/45">
                <span>● Google, Deloitte &amp; Baymard Data</span>
                <span>Built to Impress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}