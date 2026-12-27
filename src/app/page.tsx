import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { PeltTrackerClient } from "@/components/PeltTrackerClient";
import { SATCHEL_SUMMARY } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/", {
  title: "RDR2 3-Star Perfect Pelt Tracker & Satchel Checklist (2026)",
  description:
    "Interactive no-login Red Dead Redemption 2 tracker for all 21 perfect pelts needed for the Legend of the East Satchel, Pearson camp upgrades, Trapper outfits, plus recommended hunting weapons.",
});

const HOME_FAQS = [
  {
    q: "How many perfect pelts are needed for the Legend of the East Satchel?",
    a: "Crafting all 7 satchels requires exactly 21 perfect items: 7 Deer, 2 Elk, 1 Buck, 1 Bison, 1 Raccoon, 1 Badger, 1 Squirrel Carcass (not skinned), 1 Boar, 1 Iguana Skin, 1 Beaver, 1 Rabbit, 1 Panther, 1 Cougar, and 1 Wolf.",
  },
  {
    q: "Does this RDR2 pelt tracker require an account or login?",
    a: "No. Progress saves automatically in your browser localStorage, making it fast for console and PC players using a phone or second monitor.",
  },
  {
    q: "What should I unlock before grinding 3-star pelts?",
    a: "Buy Leather Working Tools from the camp ledger ($225 after Strauss's Chapter 2 lending mission) and craft the Legendary Buck Trinket at a Fence to improve your odds of getting perfect skins.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--ap-accent)" }}>
          No Login · Second-Screen Tracker
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          RDR2 3-Star Perfect Pelt Tracker
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Check off all 21 Legend of the East Satchel pelts, Pearson camp upgrades, and Trapper gear with a live remaining shopping list and exact 3-star weapon hints.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link
            href="/system-xml-generator"
            className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--ap-accent)" }}
          >
            system.xml FPS Generator
          </Link>
          <Link
            href="/legend-of-the-east-satchel"
            className="rounded-lg border px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-80"
            style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
          >
            Satchel Route Guide
          </Link>
        </div>
      </div>

      <PeltTrackerClient />

      <GuideContext path="/" />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Complete 21-Item Satchel Summary Table (Plain HTML Reference)
        </h2>
        <div
          className="overflow-x-auto rounded-xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead style={{ backgroundColor: "var(--ap-recessed)", color: "var(--ap-muted)" }}>
              <tr>
                <th className="px-4 py-2.5 font-semibold">Animal</th>
                <th className="px-4 py-2.5 font-semibold">Qty</th>
                <th className="px-4 py-2.5 font-semibold">Exact Item</th>
                <th className="px-4 py-2.5 font-semibold">Clean 3-Star Weapon</th>
              </tr>
            </thead>
            <tbody>
              {SATCHEL_SUMMARY.map((row) => (
                <tr key={row.animal} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{row.animal}</td>
                  <td className="px-4 py-2 font-mono">{row.qty}×</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{row.item}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{row.weapon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideFaq items={HOME_FAQS} />
    </div>
  );
}
