import EngagementTiers from "@/app/components/EngagementTiers";

export const metadata = {
  title: "Packages & Tiers | Renbyte",
  description:
    "Explore Website / Landing, Automation / AI Solution, AI + Website, and SaaS tiers with monthly care options.",
};

export default function TiersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#A9CFE9] via-[#C3DFF2] to-[#EAF4FB]">
      <EngagementTiers />
    </main>
  );
}