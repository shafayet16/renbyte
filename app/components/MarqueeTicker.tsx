"use client";

interface MarqueeTickerProps {
  items: string[];
  variant?: "light" | "dark";
}

export default function MarqueeTicker({
  items,
  variant = "light",
}: MarqueeTickerProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`w-full overflow-hidden border-y select-none ${
        isDark
          ? "border-white/10 bg-[#181B1E] py-3.5 text-[#F4F2EC]"
          : "border-[#1E293B]/10 bg-[#A8C5DE] py-3 text-[#1E293B]"
      }`}
    >
      <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-8 whitespace-nowrap">
        {[...items, ...items, ...items].map((label, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-8 text-[9px] font-semibold tracking-[0.28em] uppercase opacity-80"
          >
            <span>{label}</span>
            <span className="text-[10px] opacity-45">✦</span>
          </span>
        ))}
      </div>
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.3333%, 0, 0);
          }
        }
      `}</style>
    </div>
  );
}
