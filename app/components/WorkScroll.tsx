"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type CaseStudy = {
  number: string;
  title: string;
  category: string;
  metric: string;
  metricLabel: string;
  description: string;
  stack: string[];
  url: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
};

const caseStudies: CaseStudy[] = [
  {
    number: "01",
    title: "FERAL BD",
    category: "High-contrast streetwear",
    metric: "+48%",
    metricLabel: "Checkout speed",
    description:
      "Re-engineered a high-contrast streetwear engine with instant state reconciliation and a lower-friction mobile checkout.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "GSAP"],
    url: "https://feralbd.com",
    image: "/work/feral-editorial.jpg",
    imageAlt: "Editorial streetwear campaign in a restrained cream and crimson palette",
    imagePosition: "center 46%",
  },
  {
    number: "02",
    title: "HELIOX BD",
    category: "Futuristic apparel",
    metric: "<0.8s",
    metricLabel: "Edge FCP",
    description:
      "A spatial product showcase backed by edge-cached assets—built to make an ambitious visual system feel immediate.",
    stack: ["Next.js", "R3F", "FastAPI", "Cloudflare R2"],
    url: "https://heliox-bd.vercel.app",
    image: "/work/heliox-editorial.jpg",
    imageAlt: "Futuristic apparel editorial in an airy, reflective architectural space",
    imagePosition: "center 42%",
  },
  {
    number: "03",
    title: "RASTAAA",
    category: "Urban lifestyle",
    metric: "3.2×",
    metricLabel: "AOV & engagement",
    description:
      "An editorial storefront with considered micro-cart interactions, designed to make discovery feel as good as checkout.",
    stack: ["Next.js", "Lenis", "Tailwind CSS", "FastAPI"],
    url: "https://rastaaa.com",
    image: "/work/rastaaa-editorial.jpg",
    imageAlt: "Urban apparel editorial in warm late-afternoon light",
    imagePosition: "center 48%",
  },
];

export default function WorkScroll() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduceMotion) return;

      const section = sectionRef.current;
      if (!section) return;

      // Animate header into view smoothly
      gsap.fromTo(
        "[data-gallery-heading]",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector("[data-gallery-heading]"),
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative isolate z-30 bg-[#F1F2EB] text-[#2A2B2A] border-t border-white/60 py-24 sm:py-32 lg:py-40 shadow-[0_-20px_50px_rgba(0,0,0,0.08)] overflow-visible"
    >
      {/* ATMOSPHERIC SKY-BLUE BLOOMS FOR HERO COHESION */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-[#659BD0]/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-20 -right-20 h-[450px] w-[450px] rounded-full bg-[#00F2FE]/10 blur-[130px]" />

      <div className="mx-auto max-w-[1600px] px-6 sm:px-14 lg:px-24 relative z-10">
        
        {/* SECTION HEADER */}
        <header
          data-gallery-heading
          className="mb-16 flex flex-col gap-8 border-l border-[#2A2B2A]/25 pl-6 sm:mb-20 sm:pl-8 lg:mb-28 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-[#2A2B2A]/70 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#659BD0] shadow-[0_0_12px_rgba(101,155,208,0.8)] animate-pulse" />
              01 / SELECTED ARCHITECTURE
            </div>
            <h2
              id="work-heading"
              className="font-serif text-[clamp(3rem,7vw,6.75rem)] font-normal leading-[0.95] tracking-[-0.045em] text-[#2A2B2A]"
            >
              Work with a point of view.
            </h2>
            <p className="max-w-2xl text-sm font-light leading-7 text-[#2A2B2A]/85 sm:text-base sm:leading-8">
              Digital storefronts shaped around feeling, then engineered to move at the speed of the idea.
            </p>
          </div>
          <span className="pb-1 font-mono text-[10px] tracking-[0.22em] text-[#2A2B2A]/60 sm:text-xs lg:text-right">
            03 CASE STUDIES <span className="px-2 text-[#2A2B2A]/30">/</span> 2024—26
          </span>
        </header>

        {/* STICKY STACKING CARDS CONTAINER (NATURAL FLUID SCROLL) */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {caseStudies.map((project, index) => {
            const imageFirst = index % 2 === 0;
            // Calculates progressive sticky top offsets so cards cleanly stack over each other
            const stickyTopOffset = 100 + index * 24;

            return (
              <article
                key={project.number}
                className="group relative grid items-stretch gap-0 overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/85 shadow-[0_30px_80px_rgba(0,0,0,0.07)] backdrop-blur-2xl transition-all duration-500 hover:border-[#659BD0]/50 hover:shadow-[0_40px_100px_rgba(101,155,208,0.15)] lg:min-h-[520px] lg:grid-cols-12 lg:rounded-[2.25rem] sticky"
                style={{ top: `${stickyTopOffset}px`, zIndex: index + 1 }}
              >
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live website`}
                  className={`relative block min-h-[280px] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2A2B2A] sm:min-h-[380px] lg:col-span-7 lg:min-h-[520px] ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                    style={{ objectPosition: project.imagePosition }}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#2A2B2A]/25 via-transparent to-white/10" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#2A2B2A] shadow-sm backdrop-blur-md sm:left-7 sm:top-7">
                    RENBYTE / {project.number}
                  </span>
                  <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-white/90 text-xl text-[#2A2B2A] shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:rotate-45 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14">
                    ↗
                  </span>
                </Link>

                <div
                  className={`relative flex flex-col justify-between gap-10 p-6 sm:p-9 lg:col-span-5 lg:p-10 xl:p-12 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div>
                    <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#2A2B2A]/15 pb-4">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#2A2B2A]/60">
                        PROJECT / {project.number}
                      </span>
                      <span className="rounded-full border border-[#2A2B2A]/10 bg-[#2A2B2A]/5 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-[#2A2B2A]/80">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-4xl font-normal leading-none tracking-[-0.035em] text-[#2A2B2A] sm:text-5xl xl:text-6xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-sm font-light leading-7 text-[#2A2B2A]/75 sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-7 flex items-end gap-3 border-l border-[#659BD0] pl-4">
                      <span className="font-serif text-4xl leading-none tracking-tight text-[#2A2B2A] sm:text-5xl">
                        {project.metric}
                      </span>
                      <span className="pb-1 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#2A2B2A]/60">
                        {project.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#2A2B2A]/10 bg-[#2A2B2A]/5 px-3 py-1.5 font-mono text-[9px] tracking-[0.08em] text-[#2A2B2A]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-3 border-t border-[#2A2B2A]/15 pt-4 text-[10px] font-semibold tracking-[0.19em] text-[#2A2B2A] transition-colors hover:text-[#659BD0]"
                    >
                      EXPLORE THE PROJECT
                      <span aria-hidden="true" className="text-base transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-20 flex items-center justify-between border-t border-[#2A2B2A]/15 pt-6 font-mono text-[9px] tracking-[0.2em] text-[#2A2B2A]/60 sm:mt-24 sm:text-[10px]">
          <span>INDEPENDENT BY DESIGN</span>
          <span>BUILT TO FEEL DIFFERENT</span>
        </div>
      </div>
    </section>
  );
}