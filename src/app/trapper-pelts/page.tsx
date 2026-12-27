import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { RDR2_PELTS } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/trapper-pelts", {
  title: "RDR2 Trapper Perfect Pelts List: Saddles & Outfits",
  description:
    "Reference list of high-priority perfect pelts for the RDR2 Trapper including Panther Trail Saddle, Beaver Roping Saddle, Rattlesnake Vaquero Saddle, and rare Moose/Bear hides.",
});

const FAQS = [
  {
    q: "Do Trapper pelts stay saved if I sell them before crafting?",
    a: "Yes. Every perfect or legendary pelt sold to the Trapper is stored in his crafting stock across all Trapper stalls permanently.",
  },
];

export default function TrapperPage() {
  const items = RDR2_PELTS.filter((p) => p.category === "Trapper");
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Trapper Perfect Pelts List
      </h1>
      <GuideContext path="/trapper-pelts" />
      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Item</th>
              <th className="px-4 py-2.5 font-semibold">Qty</th>
              <th className="px-4 py-2.5 font-semibold">Gear Set</th>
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
