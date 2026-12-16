"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

type TrackId = "website" | "automation" | "ai_website" | "saas";
type CarePlanId = "care700" | "care2000";

interface OfferCard {
  id: string;
  tag: string;
  title: string;
  price: string;
  unit: string;
  summary: string;
  bullets: string[];
  featured?: boolean;
}

const TRACK_CARDS: {
  id: TrackId;
  code: string;
  title: string;
  ctaLabel: string;
  price: string;
  unit: string;
  summary: string;
  bullets: string[];
  featured?: boolean;
}[] = [
  {
    id: "website",
    code: "01",
    title: "Website / Landing",
    ctaLabel: "CHOOSE WEBSITE",
    price: "From ৳6,500",
    unit: "BDT",
    summary:
      "Clean websites and landing pages built to hook visitors, build trust, and convert clicks into sales.",
    bullets: [
      "Fast mobile & desktop pages",
      "Clear buyer flow without tech jargon",
      "Basic · High Design + Motion · 3D Alpha",
    ],
  },
  {
    id: "automation",
    code: "02",
    title: "Automation / AI Solution",
    ctaLabel: "CHOOSE AUTOMATION",
    price: "From ৳7,500",
    unit: "BDT",
    summary:
      "AI chatbots and workflow automations that reply fast, capture leads, and cut repetitive busywork.",
    bullets: [
      "AI chat responses & automated triggers",
      "Saves hours of manual follow-ups",
      "Starter Bot · Smart Workflows · Full Ops",
    ],
  },
  {
    id: "ai_website",
    code: "03",
    title: "AI + Website",
    ctaLabel: "CHOOSE AI + WEB",
    price: "From ৳11,500",
    unit: "BDT",
    summary:
      "Your website or landing page paired directly with AI chat and automation so traffic converts on autopilot.",
    bullets: [
      "Site/landing + AI bot + automation together",
      "Smooth lead & order capture from day one",
      "Basic · High Design + Motion · 3D Alpha",
    ],
    featured: true,
  },
  {
    id: "saas",
    code: "04",
    title: "SaaS",
    ctaLabel: "CHOOSE SAAS",
    price: "From ৳26,000",
    unit: "BDT",
    summary:
      "Custom SaaS web apps with accounts, dashboards, stats, and scalable tiers built for real users.",
    bullets: [
      "Accounts, dashboards & core features",
      "Clean setup without confusing jargon",
      "Built to scale smoothly as you grow",
    ],
  },
];

function getDesignOffers(
  track: "website" | "ai_website",
  trackLabel: string
): OfferCard[] {
  const isCombo = track === "ai_website";

  return [
    {
      id: "basic",
      tag: `${trackLabel} · 01`,
      title: "Basic",
      price: isCombo ? "৳11,500" : "৳6,500",
      unit: "STARTING BDT",
      summary: isCombo
        ? `Clean ${trackLabel} build with essential AI chat & automation to launch fast without extra fluff.`
        : `Clean, fast ${trackLabel} setup focused on launching quickly and converting visitors with ease.`,
      bullets: [
        isCombo
          ? "Site/landing + core AI bot & automation"
          : "Conversion-ready layout & fast mobile load",
        "Complex setup & tech handled for you",
        "Focused so you can drive sales right away",
      ],
    },
    {
      id: "animated",
      tag: `${trackLabel} · 02`,
      title: "High Design + Animation",
      price: isCombo ? "৳21,000" : "৳14,500",
      unit: "STARTING BDT",
      featured: true,
      summary: isCombo
        ? `Polished ${trackLabel} experience with smooth animations, stronger trust, and connected automations.`
        : `Sharp visual craft and smooth animations that make your brand look sharp and lift buyer trust.`,
      bullets: [
        "Smooth scroll & UI motion that holds attention",
        "Stronger trust to support higher conversions",
        isCombo
          ? "Smarter AI flows & automated lead/order sync"
          : "Structured sections built around buyer intent",
      ],
    },
    {
      id: "alpha3d",
      tag: `${trackLabel} · 03`,
      title: "3D Ultra Creative Alpha",
      price: isCombo ? "৳34,000" : "৳26,000",
      unit: "STARTING BDT",
      summary: isCombo
        ? `Standout 3D + motion ${trackLabel} flagship paired with custom AI & automation for maximum impact.`
        : `Interactive 3D visuals, rich motion, and memorable creative direction built to stand out.`,
      bullets: [
        "Interactive 3D visuals & expressive motion",
        "Unforgettable craft that sets you apart",
        isCombo
          ? "Flagship 3D build + full AI/automation setup"
          : "Built to hook attention & lift conversions",
      ],
    },
  ];
}

const AUTOMATION_OFFERS: OfferCard[] = [
  {
    id: "auto_starter",
    tag: "AUTOMATION · 01",
    title: "Starter AI & Bot",
    price: "৳7,500",
    unit: "STARTING BDT",
    summary:
      "Essential AI chat assistant and basic automated replies to answer common questions and capture leads fast.",
    bullets: [
      "Custom FAQ & lead-capture AI chat flow",
      "Instant automated alerts or sheet/email logging",
      "Simple setup with zero technical headache",
    ],
  },
  {
    id: "auto_smart",
    tag: "AUTOMATION · 02",
    title: "Smart Workflows + AI",
    price: "৳14,500",
    unit: "STARTING BDT",
    featured: true,
    summary:
      "Multi-step automations and smarter AI assistants that qualify leads, route tasks, and keep operations moving.",
    bullets: [
      "Smarter AI replies + multi-step workflow triggers",
      "Automated follow-ups & tool/CRM connections",
      "Built to cut daily manual busywork significantly",
    ],
  },
  {
    id: "auto_full",
    tag: "AUTOMATION · 03",
    title: "Full Ops Automation",
    price: "৳24,000",
    unit: "STARTING BDT",
    summary:
      "End-to-end automated pipelines connecting AI assistants, customer touchpoints, reporting, and custom triggers.",
    bullets: [
      "Connected workflows across your core tools",
      "Custom AI routing, summaries & notifications",
      "Engineered for reliability & easy scaling",
    ],
  },
];

const SAAS_OFFERS: OfferCard[] = [
  {
    id: "kito",
    tag: "SAAS · 01",
    title: "Kito",
    price: "৳26,000",
    unit: "STARTING BDT",
    summary:
      "Starter SaaS MVP with user accounts, core data flow, and a clean dashboard to launch and validate fast.",
    bullets: [
      "Auth, core screens & clean dashboard",
      "Built fast so you can test with real users",
      "Upgrade smoothly into Vex as you grow",
    ],
  },
  {
    id: "vex",
    tag: "SAAS · 02",
    title: "Vex",
    price: "৳38,000",
    unit: "STARTING BDT",
    featured: true,
    summary:
      "Growth SaaS tier with richer dashboards, live stats, smoother UX, and AI/automation workflows.",
    bullets: [
      "Everything in Kito + live stats & dashboards",
      "Smooth animations & optional AI automation",
      "Step up into Exa when scaling further",
    ],
  },
  {
    id: "exa",
    tag: "SAAS · 03",
    title: "Exa",
    price: "৳55,000+",
    unit: "STARTING BDT",
    summary:
      "Full-scale SaaS product with custom roles, deeper workflows, automations, and high-polish UX.",
    bullets: [
      "Everything in Vex + roles & custom workflows",
      "Automated alerts, AI flows & deeper insights",
      "Tailored for serious growth & scale",
    ],
  },
];

const CheckIcon = () => (
  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#4A9EDB] to-[#1F6FB2] text-[10px] font-bold text-white shadow-[0_2px_8px_rgba(31,111,178,0.35)]">
    ✓
  </span>
);

export default function EngagementTiers() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  const [selectedTrack, setSelectedTrack] = useState<TrackId | null>(null);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [carePlan, setCarePlan] = useState<CarePlanId>("care700");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTrackMeta =
    TRACK_CARDS.find((t) => t.id === selectedTrack) ?? null;

  const subOffers: OfferCard[] =
    selectedTrack === null
      ? []
      : selectedTrack === "saas"
        ? SAAS_OFFERS
        : selectedTrack === "automation"
          ? AUTOMATION_OFFERS
          : getDesignOffers(
              selectedTrack,
              activeTrackMeta?.title ?? "Website / Landing"
            );

  const pickedOffer = subOffers.find((o) => o.id === selectedOfferId) ?? null;

  /* Smooth entrance whenever the active track view changes */
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll<HTMLElement>(
        "[data-tier-card]"
      );
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { y: 20, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedTrack]);

  /* Smooth care panel slide-in when a tier is picked */
  useEffect(() => {
    if (!pickedOffer || !summaryRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        summaryRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [pickedOffer]);

  useEffect(() => {
    return () => {
      activeTlRef.current?.kill();
    };
  }, []);

  /* 3D pointer-tracked tilt + smooth depth lift */
  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

    gsap.to(el, {
      rotateY: px * 11,
      rotateX: -py * 11,
      y: -8,
      scale: 1.015,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const switchView = (commitState: () => void) => {
    activeTlRef.current?.kill();

    const cards = gridRef.current
      ? Array.from(gridRef.current.querySelectorAll<HTMLElement>("[data-tier-card]"))
      : [];

    if (!cards.length) {
      commitState();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        activeTlRef.current = null;
        commitState();
      },
    });

    tl.to(cards, {
      y: -10,
      scale: 0.985,
      opacity: 0,
      duration: 0.18,
      stagger: 0.025,
      ease: "power2.in",
    });

    activeTlRef.current = tl;
  };

  const handleSelectTrack = (id: TrackId) => {
    switchView(() => {
      setSelectedTrack(id);
      setSelectedOfferId(null);
    });
  };

  const handleBack = () => {
    switchView(() => {
      setSelectedTrack(null);
      setSelectedOfferId(null);
    });
  };

  const carePriceLabel =
    carePlan === "care2000" ? "+ ৳2,000/mo Care" : "+ ৳700/mo Care";

  const glassCard =
    "group relative flex flex-col justify-between rounded-[26px] border border-white/75 bg-white/80 backdrop-blur-xl text-[#16242F] shadow-[0_14px_40px_-12px_rgba(23,68,110,0.3)] [transform-style:preserve-3d] will-change-transform hover:bg-white/95 hover:shadow-[0_28px_60px_-14px_rgba(23,68,110,0.4)]";

  const darkPillBtn =
    "flex w-full items-center justify-center rounded-full bg-[#16242F] py-4 text-[10px] font-semibold tracking-[0.22em] uppercase text-white shadow-[0_12px_28px_-8px_rgba(22,36,47,0.55)] transition-[transform,background-color] duration-150 ease-out group-hover:bg-[#0E1822] active:scale-[0.98]";

  const orderSummaryText = pickedOffer
    ? `${activeTrackMeta?.title} — ${pickedOffer.title} (${pickedOffer.price}) ${carePriceLabel}`
    : "Select a track and tier above to lock in your build.";

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#A9CFE9] via-[#C3DFF2] to-[#EAF4FB] px-6 pt-24 pb-28 sm:px-12 lg:px-20 text-[#16242F]"
    >
      {/* ---------- Glassmorphic Renbyte Navbar ---------- */}
      <header
        data-hero-navbar
        className="fixed top-0 left-0 right-0 z-40 w-full border-b border-white/55 bg-white/35 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_8px_32px_rgba(23,68,110,0.08)]"
      >
        <nav className="flex w-full items-center justify-between px-6 py-3.5 sm:px-12 lg:px-16 sm:py-4">
          <Link
            href="/"
            className="z-50 flex items-center gap-2 font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#0F1B25] transition-opacity hover:opacity-75"
          >
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#1F6FB2]" />
            Renbyte
          </Link>

          <div className="hidden items-center gap-10 text-[11px] font-medium tracking-[0.25em] uppercase text-[#16242F]/80 md:flex">
            <Link
              href="/#work"
              className="transition-colors hover:text-[#0F1B25]"
            >
              CASE STUDIES
            </Link>
            <Link
              href="/#capabilities"
              className="transition-colors hover:text-[#0F1B25]"
            >
              CAPABILITIES
            </Link>
            <Link
              href="/#manifesto"
              className="transition-colors hover:text-[#0F1B25]"
            >
              HOW WE WORK
            </Link>
            <Link href="/tiers" className="font-semibold text-[#1F6FB2]">
              DEALS &amp; TIERS
            </Link>
          </div>

          <div className="hidden sm:block">
            <Link
              href="/tiers"
              className="group relative inline-flex items-center justify-center rounded-full p-[1px] transition-all duration-300 hover:scale-[1.03]"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#4A9EDB]/50 via-white/95 to-[#1F6FB2]/40 opacity-90 group-hover:opacity-100" />
              <span className="relative flex items-center justify-center overflow-hidden rounded-full bg-white/70 px-7 py-2.5 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95)] backdrop-blur-2xl transition-all group-hover:bg-white/90">
                <span className="relative z-10 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#16242F]">
                  OFFERS &amp; TIERS →
                </span>
              </span>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative z-50 flex h-4.5 w-6 flex-col justify-between focus:outline-none md:hidden"
          >
            <span
              className={`h-[2px] w-full bg-[#0F1B25] transition-transform ${
                mobileMenuOpen ? "translate-y-[8px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-3/4 bg-[#0F1B25] transition-opacity ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[2px] w-full bg-[#0F1B25] transition-transform ${
                mobileMenuOpen ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="flex flex-col gap-4 border-t border-white/50 bg-white/85 px-6 py-5 text-xs font-semibold tracking-[0.22em] uppercase text-[#16242F] backdrop-blur-2xl md:hidden">
            <Link href="/#work" onClick={() => setMobileMenuOpen(false)}>
              CASE STUDIES
            </Link>
            <Link href="/#capabilities" onClick={() => setMobileMenuOpen(false)}>
              CAPABILITIES
            </Link>
            <Link href="/#manifesto" onClick={() => setMobileMenuOpen(false)}>
              HOW WE WORK
            </Link>
            <Link
              href="/tiers"
              className="text-[#1F6FB2]"
              onClick={() => setMobileMenuOpen(false)}
            >
              DEALS &amp; TIERS
            </Link>
          </div>
        )}
      </header>

      {/* soft decorative orbs, matching the sky-blue palette */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 -left-36 h-[500px] w-[500px] rounded-full bg-white/45 blur-3xl" />
        <div className="absolute top-1/4 -right-44 h-[580px] w-[580px] rounded-full bg-[#7FBBE4]/35 blur-3xl" />
        <div className="absolute bottom-10 left-1/4 h-[440px] w-[440px] rounded-full bg-white/35 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1380px]">
        {/* ---------- Compact Page Header ---------- */}
        <div className="flex flex-col justify-between gap-4 pt-2 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#0F1B25] leading-[1.06]">
              {selectedTrack === null ? (
                "Pick Your Starting Path"
              ) : (
                <span className="bg-gradient-to-r from-[#1F6FB2] to-[#4A9EDB] bg-clip-text text-transparent">
                  {activeTrackMeta?.title}
                </span>
              )}
            </h1>
            <p className="mt-2.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#16242F]/75">
              {selectedTrack === null
                ? "Choose the build track that fits where your business or product is right now. Every option is structured for speed, clarity, and real conversions."
                : "Pick a tier below to configure monthly care, review launch requirements, and place your order."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#16242F]/70">
            {selectedTrack !== null && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-[9px] font-semibold tracking-[0.22em] uppercase text-[#16242F] shadow-xs backdrop-blur transition-all duration-150 hover:-translate-x-0.5 hover:bg-white hover:shadow-md active:scale-95"
              >
                ← All Tracks
              </button>
            )}
            <span className="rounded-full border border-white/70 bg-white/60 px-4 py-1.5 text-[10px] font-medium backdrop-blur">
              {selectedTrack === null
                ? "Step 1 of 3 · Choose Track"
                : pickedOffer
                  ? "Step 3 of 3 · Care & Order"
                  : "Step 2 of 3 · Choose Tier"}
            </span>
          </div>
        </div>

        {/* ---------- Step 1: 4 spacious 3D category cards ---------- */}
        {selectedTrack === null && (
          <div
            ref={gridRef}
            className="mt-8 grid grid-cols-1 gap-6 [perspective:1100px] sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch"
          >
            {TRACK_CARDS.map((track) => (
              <button
                key={track.id}
                type="button"
                data-tier-card
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => handleSelectTrack(track.id)}
                className={`${glassCard} p-6 sm:p-7 text-left`}
              >
                <div className="[transform:translateZ(18px)]">
                  <div className="flex items-center justify-between gap-2 text-[9px] font-semibold tracking-[0.22em] uppercase text-[#16242F]/60">
                    <span>
                      {track.code}
                      {track.featured && (
                        <span className="ml-2 rounded-full bg-[#E84855]/12 px-2.5 py-0.5 text-[#D93A47]">
                          MOST REQUESTED
                        </span>
                      )}
                    </span>
                    <span className="rounded-full border border-[#16242F]/10 bg-white/85 px-3 py-1 text-[#16242F] transition-colors duration-150 group-hover:border-[#16242F] group-hover:bg-[#16242F] group-hover:text-white">
                      SELECT
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl text-[#0F1B25]">
                    {track.title}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#16242F]/70">
                    {track.summary}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2 border-b border-[#16242F]/10 pb-4">
                    <span className="bg-gradient-to-r from-[#1F6FB2] to-[#4A9EDB] bg-clip-text font-serif text-3xl text-transparent">
                      {track.price}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#16242F]/55">
                      {track.unit}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                    {track.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckIcon />
                        <span className="leading-snug text-[#16242F]/85">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-1 [transform:translateZ(24px)]">
                  <span className={`${darkPillBtn}`}>{track.ctaLabel} →</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* ---------- Step 2: 3 spacious 3D tier cards ---------- */}
        {selectedTrack !== null && (
          <div
            ref={gridRef}
            className="mt-8 grid grid-cols-1 gap-7 [perspective:1100px] md:grid-cols-3 md:items-stretch"
          >
            {subOffers.map((offer) => {
              const isChosen = selectedOfferId === offer.id;
              return (
                <div
                  key={offer.id}
                  data-tier-card
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  onClick={() => setSelectedOfferId(offer.id)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-[26px] p-7 sm:p-8 text-[#16242F] [transform-style:preserve-3d] will-change-transform ${
                    isChosen
                      ? "border-2 border-transparent bg-white/95 backdrop-blur-xl shadow-[0_0_0_2px_#1F6FB2,0_26px_58px_-16px_rgba(31,111,178,0.4)]"
                      : offer.featured
                        ? "border border-white/75 bg-white/85 backdrop-blur-xl shadow-[0_18px_44px_-14px_rgba(232,72,85,0.25)] hover:shadow-[0_28px_60px_-14px_rgba(232,72,85,0.36)]"
                        : "border border-white/75 bg-white/80 backdrop-blur-xl shadow-[0_14px_40px_-12px_rgba(23,68,110,0.3)] hover:shadow-[0_28px_60px_-14px_rgba(23,68,110,0.38)]"
                  }`}
                >
                  {offer.featured && !isChosen && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#E84855] to-[#FF6B7A] px-4 py-1 text-[9px] font-bold tracking-[0.22em] uppercase text-white shadow-[0_8px_20px_-6px_rgba(232,72,85,0.6)] [transform:translateZ(28px)]">
                      Most Requested
                    </span>
                  )}

                  <div className="[transform:translateZ(18px)]">
                    <div className="flex items-center justify-between gap-2 text-[9px] font-semibold tracking-[0.22em] uppercase text-[#16242F]/60">
                      <span>
                        {offer.tag}
                        {offer.featured && isChosen && (
                          <span className="ml-2 rounded-full bg-[#E84855]/12 px-2.5 py-0.5 text-[#D93A47]">
                            MOST REQUESTED
                          </span>
                        )}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 transition-colors duration-150 ${
                          isChosen
                            ? "bg-[#1F6FB2] text-white shadow-[0_4px_12px_rgba(31,111,178,0.4)]"
                            : "border border-[#16242F]/10 bg-white/85 text-[#16242F]"
                        }`}
                      >
                        {isChosen ? "✓ SELECTED" : "TIER"}
                      </span>
                    </div>

                    <h2 className="mt-5 font-serif text-2xl sm:text-3xl text-[#0F1B25]">
                      {offer.title}
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#16242F]/70">
                      {offer.summary}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2.5 border-b border-[#16242F]/10 pb-5">
                      <span className="bg-gradient-to-r from-[#1F6FB2] to-[#4A9EDB] bg-clip-text font-serif text-3xl sm:text-5xl text-transparent">
                        {offer.price}
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#16242F]/55">
                        {offer.unit}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5 text-xs sm:text-sm">
                      {offer.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <CheckIcon />
                          <span className="leading-snug text-[#16242F]/85">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-1 [transform:translateZ(24px)]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOfferId(offer.id);
                      }}
                      className={`flex w-full items-center justify-center rounded-full py-4 text-[10px] font-semibold tracking-[0.22em] uppercase transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.98] ${
                        isChosen
                          ? "bg-[#1F6FB2] text-white shadow-[0_12px_28px_-8px_rgba(31,111,178,0.55)] hover:bg-[#175C94]"
                          : "border border-[#16242F]/15 bg-white text-[#16242F] hover:border-[#16242F] hover:bg-[#16242F] hover:text-white"
                      }`}
                    >
                      {isChosen
                        ? "✓ SELECTED"
                        : `SELECT ${offer.title.toUpperCase()}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ---------- Step 3: spacious care package + order ---------- */}
        {pickedOffer !== null && (
          <div ref={summaryRef} className="mt-10 space-y-6">
            <div className="rounded-[28px] border border-white/80 bg-white/85 p-7 sm:p-9 shadow-[0_28px_72px_-20px_rgba(23,68,110,0.38)] backdrop-blur-xl">
              <div className="flex flex-col justify-between gap-3 border-b border-[#16242F]/10 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[9px] font-semibold tracking-[0.25em] uppercase text-[#16242F]/60">
                    {activeTrackMeta?.title} · {pickedOffer.title}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#0F1B25]">
                    Monthly Care Package
                  </h2>
                </div>
                <p className="font-serif text-xl sm:text-3xl text-[#0F1B25]">
                  <span className="bg-gradient-to-r from-[#1F6FB2] to-[#4A9EDB] bg-clip-text text-transparent">
                    {pickedOffer.price}
                  </span>{" "}
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#16242F]/65">
                    {carePriceLabel}
                  </span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {(
                  [
                    {
                      id: "care700" as CarePlanId,
                      price: "৳700 BDT / Month",
                      badge: "SMALL FIXES & BUGS",
                      desc: "Small fixes and bugs only—no design tweaks or adjustment rights.",
                    },
                    {
                      id: "care2000" as CarePlanId,
                      price: "৳2,000 BDT / Month",
                      badge: "FIXES + ADJUSTMENT RIGHTS",
                      desc: "Small fixes and bugs plus ongoing adjustment rights for edits and tweaks.",
                    },
                  ]
                ).map((plan) => {
                  const active = carePlan === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setCarePlan(plan.id)}
                      className={`group rounded-2xl border p-6 text-left transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.99] ${
                        active
                          ? "border-transparent bg-[#16242F] text-white shadow-[0_18px_40px_-12px_rgba(22,36,47,0.55)] ring-2 ring-[#4A9EDB]/60"
                          : "border-white bg-white/90 text-[#16242F] hover:border-[#1F6FB2]/35 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-xl sm:text-2xl">
                          {plan.price}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[8px] font-semibold tracking-[0.18em] uppercase ${
                            active
                              ? "bg-white/15 text-white"
                              : "bg-[#1F6FB2]/10 text-[#1F6FB2]"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      </div>
                      <p
                        className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                          active ? "text-white/75" : "text-[#16242F]/70"
                        }`}
                      >
                        {plan.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#16242F]/10 pt-6 sm:flex-row sm:items-center">
                <div className="max-w-3xl space-y-1.5">
                  <p className="font-mono text-[9px] font-semibold tracking-[0.2em] uppercase text-[#16242F]/55">
                    {orderSummaryText}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#16242F]/75">
                    <strong className="font-semibold text-[#0F1B25]">
                      Note:
                    </strong>{" "}
                    You&apos;ll need a Cloudflare account (either add me as a
                    collaborator or share account access) and use your own wallet
                    to launch and run your startup or services. Every day your
                    build sits on hold is sales and momentum left behind.
                  </p>
                </div>

                <Link
                  href="/#contact"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E84855] to-[#FF6B7A] px-9 py-4 text-[10px] font-bold tracking-[0.24em] uppercase text-white shadow-[0_14px_34px_-8px_rgba(232,72,85,0.6)] transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-8px_rgba(232,72,85,0.7)] active:scale-[0.98]"
                >
                  PLACE ORDER →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}