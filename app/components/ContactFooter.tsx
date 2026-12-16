"use client";

import Link from "next/link";

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-[#B3CDE3] via-[#C3DFF2] to-[#EAF4FB] px-6 pt-14 pb-12 sm:px-12 lg:px-20 text-[#1A2026]"
    >
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#1A2026]/60">
          ● 06 / ORDER &amp; CONTACT
        </p>
        <h2 className="mt-3 font-serif text-4xl sm:text-6xl font-normal tracking-tight text-[#14191F]">
          Ready to launch what converts.
        </h2>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#1A2026]/75">
          Send over your track, tier, and care plan choice—or reach out directly
          to lock in your build. Have your Cloudflare access ready and your own
          wallet set for your startup or store.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="mailto:studio@renbyte.com?subject=Renbyte%20Order%20Inquiry"
            className="font-serif text-2xl sm:text-4xl text-[#14191F] underline decoration-[#1A2026]/30 underline-offset-8 transition-colors hover:text-black hover:decoration-[#14191F]"
          >
            studio@renbyte.com
          </a>
          <Link
            href="/tiers"
            className="rounded-full bg-[#14181D] px-5 py-2.5 text-[9px] font-semibold tracking-[0.22em] uppercase text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black active:scale-95"
          >
            REVIEW TIERS →
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-white/75 bg-white/70 p-6 shadow-[0_14px_36px_-14px_rgba(22,36,47,0.16)] backdrop-blur-md text-[10px] sm:grid-cols-3 sm:p-8">
          <div>
            <p className="text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/55">
              HOW ORDERING WORKS
            </p>
            <p className="mt-2 leading-relaxed text-[#1A2026]/80">
              1. Pick your track &amp; tier in Tiers.
            </p>
            <p className="leading-relaxed text-[#1A2026]/80">
              2. Choose ৳700 or ৳2,000 BDT/mo care.
            </p>
            <p className="leading-relaxed text-[#1A2026]/65">
              3. Connect Cloudflare &amp; use your own wallet.
            </p>
          </div>

          <div>
            <p className="text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/55">
              DELIVERABLES &amp; CARE
            </p>
            <p className="mt-2 leading-relaxed text-[#1A2026]/80">
              Websites, AI &amp; automation flows, and SaaS builds.
            </p>
            <p className="leading-relaxed text-[#1A2026]/65">
              ৳700/mo for small bugs &amp; fixes · ৳2,000/mo with edits.
            </p>
          </div>

          <div>
            <p className="text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/55">
              DIRECT CHANNELS
            </p>
            <div className="mt-2 flex flex-col gap-1.5 text-[#1A2026]/80">
              <a
                href="mailto:studio@renbyte.com?subject=New%20Build%20Order"
                className="transition-colors hover:text-black"
              >
                Email Order Desk ↗
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-black"
              >
                X (Twitter) ↗
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-black"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#1A2026]/10 pt-6 font-mono text-[8px] tracking-[0.2em] uppercase text-[#1A2026]/55 sm:flex-row">
          <span>© 2026 RENBYTE. ALL RIGHTS RESERVED.</span>
          <span>BUILT TO CONVERT · OWNED BY YOU</span>
        </div>
      </div>
    </footer>
  );
}