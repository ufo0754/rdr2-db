import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { WEAPON_GUIDE } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/hunting-weapons", {
  title: "RDR2 Clean 3-Star Hunting Weapons & Ammo Chart",
  description:
    "Match every Red Dead Redemption 2 animal size with the exact weapon and ammo needed to keep 3-star Perfect pelts intact.",
});

const FAQS = [
  {
    q: "Does a Poison Arrow ruin a 3-star cougar or panther pelt?",
    a: "No. Poison Arrows preserve 3-star quality on massive predators like cougars, panthers, and bears while stopping their charge.",
  },
];

export default function WeaponsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Clean 3-Star Hunting Weapons Chart
      </h1>
      <GuideContext path="/hunting-weapons" />
      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Animal Size</th>
              <th className="px-4 py-2.5 font-semibold">Best Weapon</th>
              <th className="px-4 py-2.5 font-semibold">Ammo</th>
              <th className="px-4 py-2.5 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {WEAPON_GUIDE.map((w) => (
              <tr key={w.size} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{w.size}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{w.weapon}</td>
                <td className="px-4 py-2 font-mono">{w.ammo}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{w.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
