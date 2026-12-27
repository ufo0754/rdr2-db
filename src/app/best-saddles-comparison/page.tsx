import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/best-saddles-comparison", {
  title: "RDR2 Best Saddles Comparison: Nacogdoches vs Panther Trail vs Beaver Roping",
  description:
    "Compare Red Dead Redemption 2 saddles across Story Mode and Red Dead Online: Nacogdoches + Hooded Stirrups (+3 speed/accel), Panther Trail (-26% stamina), and Beaver Roping (-26% health).",
});

const SADDLES = [
  { name: "Nacogdoches + Hooded Stirrups", source: "Stable (Story & RDO)", speed: "+3 Speed / +3 Accel", stamina: "-35% to -50% drain", health: "Standard", note: "Meta king in RDO and fastest raw setup in Story Mode with L3 calm loop." },
  { name: "Panther Trail Saddle", source: "Trapper (1× Perfect Panther)", speed: "+2 Speed / +2 Accel", stamina: "-26% drain / +24% regen", health: "-20% core drain", note: "Best all-around crafted Trapper saddle (no stirrup upgrades needed)." },
  { name: "Beaver Roping Saddle", source: "Trapper (1× Perfect Beaver)", speed: "+2 Speed / +2 Accel", stamina: "-20% drain / +24% regen", health: "-26% core drain", note: "Strongest health-core shielding among crafted Trapper saddles." },
] as const;

const FAQS = [
  { q: "Can Trapper saddles accept upgraded Hooded Stirrups?", a: "No. Crafted Trapper saddles (Panther Trail, Beaver Roping) have fixed built-in bonuses including +2 Speed and a flat 50% core drain reduction, so they cannot equip stable stirrups." },
  { q: "What is the best saddle in Red Dead Online?", a: "The Nacogdoches Saddle paired with Hooded Stirrups gives +3 Speed/+3 Acceleration and massive stamina reduction for near-infinite sprinting." },
];

export default function BestSaddlesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Best Saddles Comparison
      </h1>
      <GuideContext path="/best-saddles-comparison" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Saddle</th>
              <th className="px-4 py-2.5 font-semibold">How to Get</th>
              <th className="px-4 py-2.5 font-semibold">Speed Bonus</th>
              <th className="px-4 py-2.5 font-semibold">Stamina</th>
              <th className="px-4 py-2.5 font-semibold">Health Core</th>
              <th className="px-4 py-2.5 font-semibold">Verdict</th>
            </tr>
          </thead>
          <tbody>
            {SADDLES.map((s) => (
              <tr key={s.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{s.name}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{s.source}</td>
                <td className="px-4 py-2 font-mono">{s.speed}</td>
                <td className="px-4 py-2 font-mono">{s.stamina}</td>
                <td className="px-4 py-2 font-mono">{s.health}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{s.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
