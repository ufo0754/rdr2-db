import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { RDR2_PELTS } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/camp-upgrades", {
  title: "RDR2 Pearson Camp Upgrades Pelt Checklist",
  description:
    "All key perfect hides, pelts, and carcasses needed for Pearson's cosmetic camp upgrades in Red Dead Redemption 2.",
});

const FAQS = [
  {
    q: "Are Pearson cosmetic camp upgrades required for 100% completion?",
    a: "No. Cosmetic camp upgrades are purely visual, though crafting the Legend of the East Satchel is strongly recommended for convenience.",
  },
];

export default function CampUpgradesPage() {
  const items = RDR2_PELTS.filter((p) => p.category === "Camp");
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Pearson Camp Upgrades Checklist
      </h1>
      <GuideContext path="/camp-upgrades" />
      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Item</th>
              <th className="px-4 py-2.5 font-semibold">Qty</th>
              <th className="px-4 py-2.5 font-semibold">Camp Spot</th>
              <th className="px-4 py-2.5 font-semibold">Weapon</th>
              <th className="px-4 py-2.5 font-semibold">Best Area</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{p.item}</td>
                <td className="px-4 py-2 font-mono">{p.qty}×</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{p.group}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{p.weapon}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{p.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
