import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/collectibles-cheats-honor", {
  title: "RDR2 Collectibles, Cheat Codes & Honor System Guide",
  description:
    "Quick reference for RDR2's 14 Legendary Fish, 20 Dreamcatchers, 30 Dinosaur Bones, 10 Rock Carvings, official Cheat Codes (warnings), and Honor (-300 to +300) discounts.",
});

const COLLECTIBLES = [
  { name: "Legendary Fish (14)", quest: "A Fisher of Men (Jeremy Gill)", reward: "Catch-and-Release invitation & reward", tip: "Buy Special River, Lake, and Swamp Lures at the Lagras bait shop." },
  { name: "Dreamcatchers (20)", quest: "Free-roam inspection", reward: "Ancient Arrowhead (2× Bow Dead Eye stamina)", tip: "Final reward lies inside the cave behind Elysian Pool waterfall." },
  { name: "Dinosaur Bones (30)", quest: "A Test of Faith (Deborah MacGuiness)", reward: "Jawbone Knife + 100% progress", tip: "Use Eagle Eye to spot orange glows; heavily concentrated in New Austin." },
  { name: "Rock Carvings (10)", quest: "Geology for Beginners (Francis Sinclair)", reward: "Brass Compass → Raven Claw Talisman", tip: "Mail all 10 locations, then revisit Sinclair's cabin northwest of Strawberry." },
] as const;

const FAQS = [
  { q: "Do RDR2 cheat codes disable saving and achievements?", a: "Yes. Activating any official cheat code permanently disables trophies/achievements and blocks saving progress while cheats remain active." },
  { q: "What store discount does maximum High Honor grant in RDR2?", a: "Reaching high positive Honor (scale runs from -300 to +300) unlocks up to 50% store discounts plus unique outfits and story reactions." },
];

export default function CollectiblesCheatsHonorPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Collectibles, Cheats &amp; Honor Guide
      </h1>
      <GuideContext path="/collectibles-cheats-honor" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Collectible</th>
              <th className="px-4 py-2.5 font-semibold">Questline</th>
              <th className="px-4 py-2.5 font-semibold">Key Reward</th>
              <th className="px-4 py-2.5 font-semibold">Quick Tip</th>
            </tr>
          </thead>
          <tbody>
            {COLLECTIBLES.map((c) => (
              <tr key={c.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{c.name}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{c.quest}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-accent)" }}>{c.reward}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{c.tip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed">
        <div className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Cheat Codes Warning</h2>
          <p>Pause → Settings → Cheats (Triangle / Y). Cheats <strong style={{ color: "var(--ap-text)" }}>disable Achievements/Trophies and block saving</strong>—always create a manual backup save first.</p>
          <p className="font-mono text-xs">&ldquo;Run! Run! Run!&rdquo; (Race horse) · &ldquo;A simple life for a noble death&rdquo; (Basic weapons)</p>
        </div>
        <div className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Honor Scale (-300 to +300)</h2>
          <p><strong style={{ color: "var(--ap-text)" }}>High Honor:</strong> Up to 50% store discounts, extra outfits, and positive ending beats.</p>
          <p><strong style={{ color: "var(--ap-text)" }}>Low Honor:</strong> Extra loot drops on defeated enemies, no store discounts.</p>
        </div>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
