import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/trinkets-talismans", {
  title: "RDR2 Best Trinkets & Talismans for Hunting (Legendary Parts)",
  description:
    "Permanent passive perks in Red Dead Redemption 2: Buck Antler Trinket (3-star pelts), Pronghorn Horn Trinket (no spoilage), Beaver Tooth Trinket, and missable trinkets.",
});

const TRINKETS = [
  { name: "Buck Antler Trinket", part: "Legendary Buck Antler", perk: "Increases chance of upgrading skinned pelts to 3-star Perfect quality.", priority: "Must-Have #1" },
  { name: "Pronghorn Horn Trinket", part: "Legendary Pronghorn Horn", perk: "Prevents animals stowed on your horse from spoiling (huge for Hunting Requests).", priority: "Must-Have #2" },
  { name: "Beaver Tooth Trinket", part: "Legendary Beaver Tooth", perk: "Slows weapon degradation by 10% permanently.", priority: "High" },
  { name: "Bison Horn Trinket", part: "Legendary Bison Horn", perk: "Reduces stamina drain speed by 10%.", priority: "High" },
  { name: "Hawk Talon / Cat Eye / Iguana Scale", part: "Special / Hidden", perk: "Bonus passive perks—check missable mission/edition availability.", priority: "Optional" },
] as const;

const FAQS = [
  { q: "Do RDR2 Trinket bonuses stay active even if not equipped?", a: "Yes. Once crafted at a Fence, every Trinket perk works passively at all times without needing to appear on your outfit." },
];

export default function TrinketsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Trinkets &amp; Talismans Guide
      </h1>
      <GuideContext path="/trinkets-talismans" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Trinket</th>
              <th className="px-4 py-2.5 font-semibold">Material</th>
              <th className="px-4 py-2.5 font-semibold">Permanent Perk</th>
              <th className="px-4 py-2.5 font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody>
            {TRINKETS.map((t) => (
              <tr key={t.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{t.name}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{t.part}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{t.perk}</td>
                <td className="px-4 py-2 font-semibold" style={{ color: "var(--ap-accent)" }}>{t.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
