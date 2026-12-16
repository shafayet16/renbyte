"use client";

import MarqueeTicker from "./MarqueeTicker";

const DISCIPLINES = [
  {
    eyebrow: "CAPABILITY 01",
    title: "UI/UX, Motion & 3D",
    items: [
      "Standout, High-Trust Design",
      "Smooth Scroll & UI Animations",
      "Interactive 3D Product Views",
      "Built to Hook & Convert Buyers",
    ],
  },
  {
    eyebrow: "CAPABILITY 02",
    title: "E-Commerce & Checkout",
    items: [
      "Custom Carts & Frictionless Checkout",
      "Upsells, Bundles & Repeat Flow",
      "Fast Mobile Storefront Speed",
      "Secure Payments & Order Logic",
    ],
  },
  {
    eyebrow: "CAPABILITY 03",
    title: "Live Stats & Dashboards",
    items: [
      "Real-Time Sales & Funnel Stats",
      "Custom Admin & Revenue Dashboards",
      "Conversion & Order Tracking",
      "Clear Numbers Without Guesswork",
    ],
  },
  {
    eyebrow: "CAPABILITY 04",
    title: "AI Bots & Automation",
    items: [
      "Smart AI Chatbots & 24/7 Support",
      "LLM Assistants & Lead Capture",
      "Automated Orders, Alerts & CRM Sync",
      "Protected Data & Zero-Stress Ops",
    ],
  },
];

const AWARDS = [
  "E-COMMERCE & CHECKOUT READY",
  "LIVE STATS & DASHBOARDS",
  "AI CHATBOTS & AUTOMATION",
  "3D, MOTION & UI/UX",
  "SECURE & EASY TO RUN",
];

const DARK_MARQUEE = [
  "E-COMMERCE & LIVE DASHBOARDS",
  "AI CHATBOTS & WORKFLOW AUTOMATION",
  "3D VISUALS & SMOOTH MOTION",
  "BUILT FOR SALES & PEACE OF MIND",
];

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="bg-gradient-to-b from-[#F6F4EE] via-[#DCECF7] to-[#B3CDE3] text-[#1A2026]"
    >
      <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-10 sm:px-12 lg:px-20">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#1A2026]/55">
              05 / WHAT WE BUILD FOR YOU
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#14191F]">
              Everything Your Brand Needs to Win
            </h2>
          </div>
          <span className="text-[9px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/50">
            STORES · DASHBOARDS · AI &amp; 3D
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DISCIPLINES.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-white/75 bg-white/70 p-6 shadow-[0_12px_32px_-14px_rgba(22,36,47,0.16)] backdrop-blur-md"
            >
              <p className="text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/50">
                {d.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-lg leading-snug text-[#14191F]">
                {d.title}
              </h3>
              <ul className="mt-4 space-y-2 border-t border-[#1A2026]/10 pt-4 text-[11px] text-[#1A2026]/75">
                {d.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#1F6FB2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Soft gradient divider instead of a hard hairline border */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-[#1A2026]/15 to-transparent" />

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-6 text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/60">
          {AWARDS.map((award) => (
            <span key={award}>{award}</span>
          ))}
        </div>
      </div>

      {/* Softly framed ticker */}
      <div className="mx-auto max-w-[1320px] px-6 pb-4 sm:px-12 lg:px-20">
        <div className="overflow-hidden rounded-2xl shadow-[0_14px_34px_-12px_rgba(20,25,31,0.28)]">
          <MarqueeTicker items={DARK_MARQUEE} variant="dark" />
        </div>
      </div>
    </section>
  );
}