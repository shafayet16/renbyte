"use client";

const PILLARS = [
  {
    code: "01",
    eyebrow: "HEAVY LIFTING HANDLED",
    title: "Deep Functionality Without the Jargon",
    body: "Real stores need more than pretty pages—they need reliable cart rules, clean data flows, and fast edge delivery. We translate the technical complexity into plain talk and build it rock-solid behind the scenes.",
  },
  {
    code: "02",
    eyebrow: "DESIGN THAT HOLDS ATTENTION",
    title: "Expressive, Memorable Craft",
    body: "Flat, predictable templates blend into the noise. We pair crisp layout discipline with playful, engaging motion that makes visitors linger, explore, and remember your brand.",
  },
  {
    code: "03",
    eyebrow: "FOCUS ON WHAT PAYS",
    title: "Your Energy on Conversions, Ours on the Rest",
    body: "You shouldn't spend weeks decoding tech specs or chasing slow fixes. With easy communication and fast adjustments, you stay focused on offers, customers, and sales while we keep the engine running smoothly.",
  },
];

export default function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="bg-gradient-to-b from-[#F6F4EE] via-[#F4F1EA] to-[#F6F4EE] px-6 py-20 sm:px-12 lg:px-20 text-[#1A2026]"
    >
      <div className="mx-auto max-w-[1320px]">
        <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#1A2026]/55">
          04 / WHY CLIENTS PARTNER WITH US
        </p>
        <blockquote className="mt-4 max-w-4xl font-serif text-3xl sm:text-5xl font-normal leading-[1.15] tracking-tight text-[#14191F]">
          &ldquo;We take on the complex engineering, edge speed, and
          behind-the-scenes mechanics so that you can put your energy into
          conversions, backed by design people genuinely enjoy using.&rdquo;
        </blockquote>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#1A2026]/15 pt-10 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="space-y-2.5 rounded-2xl border border-black/5 bg-white/55 p-5 shadow-[0_8px_24px_-14px_rgba(22,36,47,0.1)]"
            >
              <div className="flex items-center gap-2 text-[8px] font-semibold tracking-[0.25em] uppercase text-[#1A2026]/55">
                <span className="font-mono text-[#14191F]">{pillar.code}</span>
                <span>/</span>
                <span>{pillar.eyebrow}</span>
              </div>
              <h3 className="font-serif text-xl text-[#14191F]">{pillar.title}</h3>
              <p className="text-xs leading-relaxed text-[#1A2026]/70">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}