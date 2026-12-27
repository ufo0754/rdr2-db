import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/exotics-hunting-requests", {
  title: "RDR2 Exotics (Algernon Wasp) & Hunting Requests Guide",
  description:
    "Avoid RDR2's two hardest 100% grinds: Algernon Wasp's 5 Exotics lists and Ms. Hobbs's 5 Hunting Requests. Pre-farming tips, greyed-out mail fixes, and spoilage prevention.",
});

const FAQS = [
  {
    q: "Why does the RDR2 100% checklist stay unchecked after finishing one Exotics list?",
    a: "The in-game 100% completion tracker only ticks off after you complete all 5 sequential Exotics requests for Algernon Wasp, and likewise only after finishing the final Hunting Request epilogue interaction for Ms. Hobbs.",
  },
  {
    q: "Why is the Mail option greyed out for my RDR2 Hunting Request?",
    a: "You must hold every single item on the active list simultaneously, and every animal must be a pristine 3-star unskinned carcass that has not spoiled. Craft the Pronghorn Horn Trinket to prevent horse/carriage spoilage.",
  },
  {
    q: "Should I farm Exotics plumes and small birds before starting the requests?",
    a: "Yes. Players widely report noticeable spawn-rate drops once a plume or carcass becomes an active quest objective. Collecting plumes in Bayou Nwa and small birds with Small Game Arrows beforehand saves hours.",
  },
];

export default function ExoticsHuntingRequestsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
          RDR2 Exotics &amp; Hunting Requests Survival Guide
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>
          Because RDR2&apos;s in-game log hides live per-item counts, Algernon Wasp (5 lists) and Ms. Hobbs (5 mail sets) trip up more 100% hunters than any other quests.
        </p>
      </div>

      <GuideContext path="/exotics-hunting-requests" />

      <div className="grid gap-4 md:grid-cols-2">
        <section
          className="space-y-3 rounded-2xl border p-5 text-sm leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Algernon Wasp — Exotics (5 Lists)
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Unlocks in Chapter 4 inside the Saint Denis greenhouse (<em>Duchesses and Other Animals</em>).</li>
            <li>Pre-farm egret, heron, and spoonbill plumes around <strong style={{ color: "var(--ap-text)" }}>Bayou Nwa &amp; Bluewater Marsh</strong> before accepting List 1.</li>
            <li>Orchids spawn at fixed map spots—stop one short of capping a species until its specific list is active if the game temporarily hides the final spawn.</li>
            <li>Check your satchel manually to count plumes and orchids instead of relying on the log UI.</li>
          </ul>
        </section>

        <section
          className="space-y-3 rounded-2xl border p-5 text-sm leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Ms. Hobbs — Hunting Requests (5 Mail Sets)
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Grab the first poster at <strong style={{ color: "var(--ap-text)" }}>Valentine Train Station</strong> (if missing, finish early stranger quests like <em>The Ties That Bind Us</em>).</li>
            <li>Use <strong style={{ color: "var(--ap-text)" }}>Small Game Arrows</strong> + Legendary Buck Trinket to pre-bag 3-star pocket birds (cardinals, woodpeckers, orioles, robins, blue jays).</li>
            <li>Never skin, cook, or let carcasses spoil—craft the <strong style={{ color: "var(--ap-text)" }}>Pronghorn Horn Trinket</strong> before carrying medium carcasses on your horse.</li>
            <li>Mail only lights up once <em>every</em> item for that active poster is in your inventory simultaneously.</li>
          </ul>
        </section>
      </div>

      <section
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[520px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Symptom / Bug</th>
              <th className="px-4 py-2.5 font-semibold">Cause</th>
              <th className="px-4 py-2.5 font-semibold">Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>Mail prompt greyed out</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Missing item, skinned carcass, or &lt;3 stars</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Verify full set as pristine unskinned carcasses</td>
            </tr>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>100% tracker still unchecked</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Only counts full questline completion</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Complete all 5 stages + final invitation reward</td>
            </tr>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>Target birds stopped spawning</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Active request throttles spawns</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Pre-hunt ahead of time or save/reload outside spawn zone</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: "var(--ap-accent)" }}>
          Back to 3-Star Pelt Tracker
        </Link>
        <Link href="/hunting-weapons" className="rounded-lg border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Clean 3-Star Weapons Chart
        </Link>
      </div>

      <GuideFaq items={FAQS} />
    </div>
  );
}
