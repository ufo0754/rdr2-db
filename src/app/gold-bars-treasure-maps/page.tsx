import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/gold-bars-treasure-maps", {
  title: "RDR2 Gold Bars & Treasure Maps Locations (Fast Early Cash)",
  description:
    "Fastest early-game gold bars in Red Dead Redemption 2: Limpany sheriff office bar, Cotorra Springs train wreck, Jack Hall Gang, Poisonous Trail, High Stakes, and Landmarks of Riches.",
});

const MAPS = [
  { name: "Limpany Burnt Town", bars: "1 Gold Bar (Free)", unlock: "Chapter 2 (Horseshoe Overlook)", note: "Inside the lockbox behind the Sheriff's desk; no treasure map needed." },
  { name: "Cotorra Springs Train Wreck", bars: "2 Gold Bars (Free)", unlock: "Chapter 2", note: "Climb into the vertical derailed train car beneath the bridge." },
  { name: "Jack Hall Gang", bars: "2 Gold Bars", unlock: "Chapter 2", note: "Buy/steal Map 1 west of Flatneck Station; easiest map chain." },
  { name: "The Poisonous Trail", bars: "4 Gold Bars", unlock: "Chapter 2", note: "Starts inside Flaco Hernandez's cabin at Cairn Lake." },
  { name: "High Stakes", bars: "3 Gold Bars", unlock: "Chapter 3", note: "Triggered by a treasure hunter encounter near Riggs Station." },
  { name: "Landmarks of Riches", bars: "6 Gold Bars", unlock: "Chapter 2 (PC/Expanded)", note: "Starts at the Obelisk northwest of Lake Owanjila." },
] as const;

const FAQS = [
  { q: "Where do I sell Gold Bars for cash in RDR2?", a: "Sell Gold Bars to any Fence (Emerald Ranch, Rhodes, Saint Denis, or Van Horn) for $500 each." },
];

export default function GoldBarsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Gold Bars &amp; Treasure Maps Guide
      </h1>
      <GuideContext path="/gold-bars-treasure-maps" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Location / Map Chain</th>
              <th className="px-4 py-2.5 font-semibold">Payout</th>
              <th className="px-4 py-2.5 font-semibold">Available</th>
              <th className="px-4 py-2.5 font-semibold">Key Hint</th>
            </tr>
          </thead>
          <tbody>
            {MAPS.map((m) => (
              <tr key={m.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{m.name}</td>
                <td className="px-4 py-2 font-mono" style={{ color: "var(--ap-accent)" }}>{m.bars}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{m.unlock}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{m.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
