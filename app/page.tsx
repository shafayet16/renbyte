"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import HaloBtn from "./components/HaloBtn";
import MarqueeTicker from "./components/MarqueeTicker";
import SelectedWorks from "./components/SelectedWorks";
import ConversionImpact from "./components/ConversionImpact";
import ManifestoSection from "./components/ManifestoSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import ContactFooter from "./components/ContactFooter";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const SkyCanvas = dynamic<{ loadProgress: number }>(
  () => import("./components/SkyCanvas"),
  { ssr: false }
);

const HERO_MARQUEE_ITEMS = [
  "HIGH-CONVERTING WEB APPS",
  "NEXT.JS & REACT ENGINEERING",
  "FASTER LOAD TIMES",
  "CUSTOM PRODUCT INTERFACES",
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) {
        setLoadProgress(1);
        return;
      }

      const tl = gsap.timeline({
        onUpdate: () => {
          setLoadProgress(tl.progress());
        },
      });

      tl.to("[data-preloader]", {
        yPercent: -100,
        duration: 1.1,
        ease: "power4.inOut",
        delay: 0.2,
      })
        .fromTo(
          "[data-hero-navbar]",
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          "[data-hero-title]",
          { y: 60, opacity: 0, skewY: 2 },
          { y: 0, opacity: 1, skewY: 0, duration: 1.3, ease: "power3.out" },
          "-=0.8"
        )
        .fromTo(
          "[data-hero-subtitle]",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
          "-=1.0"
        )
        .fromTo(
          "[data-hero-btn]",
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          "[data-sidebar]",
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
          "-=1.0"
        );
    },
    { scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      className="relative w-full bg-[#F1F2EB] selection:bg-[#2A2B2A] selection:text-[#F1F2EB] overflow-x-hidden"
    >
      {/* LUXURY PRELOADER CURTAIN */}
      <div
        data-preloader
        className="fixed inset-0 z-50 bg-[#7CAADA] flex items-center justify-center pointer-events-none"
      >
        <span className="font-serif text-white text-xl tracking-[0.3em] uppercase animate-pulse">
          Renbyte
        </span>
      </div>

      {/* SURFACE GRAIN OVERLAY */}
      <div className="fixed inset-0 bg-[radial-gradient(rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none z-10" />

      {/* NAVBAR */}
      <header
        data-hero-navbar
        className="fixed top-0 left-0 right-0 z-40 w-full border-b border-white/20 bg-white/10 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_32px_rgba(0,0,0,0.06)] opacity-0"
      >
        <nav className="flex w-full items-center justify-between px-6 py-4 sm:px-12 lg:px-16 sm:py-5">
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl tracking-tight text-white font-normal hover:opacity-80 transition-opacity z-50 flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
            Renbyte
          </Link>

          <div className="hidden md:flex items-center gap-10 text-[11px] font-medium tracking-[0.25em] uppercase text-white/90">
            <Link href="#work" className="hover:text-white transition-colors">
              CASE STUDIES
            </Link>
            <Link href="#capabilities" className="hover:text-white transition-colors">
              CAPABILITIES
            </Link>
            <Link href="#manifesto" className="hover:text-white transition-colors">
              HOW WE WORK
            </Link>
            <Link href="/tiers" className="hover:text-white transition-colors">
              DEALS &amp; TIERS
            </Link>
          </div>

          <div className="hidden sm:block">
            <Link
              href="/tiers"
              className="group relative inline-flex items-center justify-center rounded-full p-[1px] transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-200/40 via-white/90 to-amber-100/60 opacity-90 group-hover:opacity-100" />
              <span className="relative flex items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 px-7 py-2.5 backdrop-blur-2xl transition-all shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9)] overflow-hidden">
                <span className="relative z-10 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2B2A]">
                  OFFERS &amp; TIERS →
                </span>
              </span>
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative z-50 flex flex-col justify-between w-6 h-4.5 focus:outline-none"
          >
            <span
              className={`w-full h-[2px] bg-white transition-transform ${
                mobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`w-3/4 h-[2px] bg-white transition-opacity ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-full h-[2px] bg-white transition-transform ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full bg-gradient-to-b from-[#7CAADA] via-[#659BD0] to-[#5187BF] overflow-hidden">
        <SkyCanvas loadProgress={loadProgress} />

        <div className="relative z-10 flex flex-col lg:flex-row w-full h-full pointer-events-none">
          <div className="relative flex h-full w-full lg:w-[76%] items-center justify-start px-6 sm:px-16 lg:px-24 pt-24 lg:pt-0">
            <div className="relative z-10 space-y-4 border-l border-white/30 pl-6 lg:pl-8 py-2 pointer-events-auto max-w-2xl">
              <h1
                data-hero-title
                className="font-serif text-4xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-white drop-shadow-md leading-[1.1] opacity-0"
              >
                Renbyte
              </h1>
              <p
                data-hero-subtitle
                className="font-sans text-base sm:text-2xl font-light tracking-wide text-white/90 drop-shadow opacity-0"
              >
                Web products and interfaces engineered to convert
              </p>
              <div data-hero-btn className="flex flex-wrap items-center gap-4 pt-4 sm:pt-6 opacity-0">
                <HaloBtn
                  onClick={() =>
                    document
                      .getElementById("work")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore Work &rarr;
                </HaloBtn>
                <Link
                  href="/tiers"
                  className="rounded-full border border-white/40 bg-white/15 px-6 py-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-[#16242F]"
                >
                  DEALS &amp; TIERS →
                </Link>
              </div>
            </div>
          </div>

          <div
            data-sidebar
            className="hidden lg:relative lg:flex h-full w-[24%] overflow-hidden bg-gradient-to-r from-[#F1F2EB]/40 via-[#F1F2EB]/75 to-[#F1F2EB]/90 backdrop-blur-3xl shadow-[-30px_0_60px_-10px_rgba(0,0,0,0.06)] z-20 pointer-events-auto opacity-0"
          >
            <div className="relative z-20 flex h-full flex-col justify-between p-8 pt-28 text-[#2A2B2A] w-full">
              <div className="space-y-6">
                <span className="text-[9px] font-semibold tracking-[0.3em] uppercase opacity-50">
                  01 / INDEX
                </span>
                <ul className="space-y-4 text-xs font-medium tracking-[0.2em] uppercase">
                  <li
                    onClick={() =>
                      document
                        .getElementById("work")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    SELECTED WORK
                  </li>
                  <li
                    onClick={() =>
                      document
                        .getElementById("capabilities")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    CAPABILITIES
                  </li>
                  <li
                    onClick={() =>
                      document
                        .getElementById("manifesto")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    HOW WE WORK
                  </li>
                  <li>
                    <Link
                      href="/tiers"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1F6FB2] hover:opacity-75 transition-opacity"
                    >
                      DEALS &amp; TIERS →
                    </Link>
                  </li>
                  <li
                    onClick={() =>
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    GET IN TOUCH
                  </li>
                </ul>
              </div>
              <div className="border-t border-[#2A2B2A]/15 pt-4 text-[9px] tracking-[0.25em] font-medium uppercase opacity-70">
                ● ACCEPTING CLIENT PROJECTS
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker items={HERO_MARQUEE_ITEMS} variant="light" />
      <SelectedWorks />
      <ConversionImpact />
      <ManifestoSection />
      <CapabilitiesSection />
      <ContactFooter />
    </main>
  );
}