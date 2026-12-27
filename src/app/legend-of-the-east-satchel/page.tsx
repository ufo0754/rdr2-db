import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { RDR2_PELTS } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/legend-of-the-east-satchel", {
  title: "Legend of the East Satchel Guide: All 7 Satchels & 21 Pelts",
  description:
    "Step-by-step RDR2 Legend of the East Satchel unlocking order, all 7 satchel recipes, $225 Leather Working Tools requirement, and Legendary Buck Trinket tips.",
});

const FAQS = [
  {
    q: "Can I get the Legend of the East Satchel in Chapter 2?",
    a: "Yes. Once you unlock the camp ledger and buy Leather Working Tools ($225), you can hunt every single required animal—including the iguana on Flat Iron Lake islands west of Rhodes—before finishing Chapter 2.",
  },
  {
    q: "Why does Pearson not accept my squirrel pelt?",
    a: "The Ingredients Satchel requires a Perfect Squirrel Carcass, not a skinned pelt. Shoot a 3-star squirrel with a Small Game Arrow and turn it in whole.",
  },
];

export default function SatchelPage() {
  const groups = Array.from(new Set(RDR2_PELTS.filter((p) => p.category === "Satchel").map((p) => p.group)));

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
          Legend of the East Satchel Guide
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>
          Unlock 99-slot inventory capacity for almost every item in Red Dead Redemption 2 by crafting all 6 prerequisite satchels plus the final upgrade at Pearson&apos;s camp table.
        </p>
      </div>

      <GuideContext path="/legend-of-the-east-satchel" />

      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((group) => {
          const items = RDR2_PELTS.filter((p) => p.category === "Satchel" && p.group === group);
          return (
            <section
              key={group}
              className="space-y-2 rounded-2xl border p-5"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{group}</h2>
              <ul className="space-y-1.5 text-xs" style={{ color: "var(--ap-muted)" }}>
                {items.map((item) => (
                  <li key={item.id}>
                    <strong style={{ color: "var(--ap-text)" }}>{item.qty}× {item.item}</strong> — {item.weapon} ({item.location})
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Link
        href="/"
        className="inline-flex rounded-lg px-4 py-2 text-xs font-semibold text-white"
        style={{ backgroundColor: "var(--ap-accent)" }}
      >
        Open Interactive Pelt Tracker
      </Link>

      <GuideFaq items={FAQS} />
    </div>
  );
}
