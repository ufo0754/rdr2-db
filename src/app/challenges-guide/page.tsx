import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { CHALLENGES_LIST } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/challenges-guide", {
  title: "RDR2 90 Challenges Quick Guide (All 9 Categories)",
  description:
    "Quick overview of all 9 Red Dead Redemption 2 challenge categories (Bandit, Explorer, Gambler, Herbalist, Horseman, Master Hunter, Sharpshooter, Survivalist, Weapons Expert).",
});

const FAQS = [
  {
    q: "Which RDR2 challenge takes the longest?",
    a: "Gambler 8 (winning 3 Blackjack hands with 3+ hits) relies on RNG, and Herbalist 9 requires tracking 43 distinct plants across the map.",
  },
];

export default function ChallengesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 90 Challenges Quick Guide
      </h1>
      <GuideContext path="/challenges-guide" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CHALLENGES_LIST.map((c) => (
          <section
            key={c.name}
            className="space-y-1.5 rounded-2xl border p-5"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
              {c.name} ({c.ranks} Ranks)
            </h2>
            <p className="text-xs font-medium" style={{ color: "var(--ap-accent)" }}>{c.reward}</p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{c.tip}</p>
          </section>
        ))}
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
