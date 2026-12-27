import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { HORSES_LIST } from "@/lib/rdr2-data";

export const metadata = pageMetadata("/horses-comparison", {
  title: "RDR2 Best Horses Comparison: Stats, Handling & Locations",
  description:
    "Compare top Red Dead Redemption 2 horses side by side: White Arabian, Missouri Fox Trotter, Turkoman, Thoroughbred, Andalusian, and early-game locations.",
});

const FAQS = [
  {
    q: "What is the best free early-game horse in RDR2?",
    a: "The wild White Arabian near Lake Isabella in Grizzlies West has elite handling and top acceleration from Chapter 2 onward. The Perlino Andalusian near Brandywine Drop is a great tankier free option.",
  },
];

export default function HorsesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Best Horses Comparison
      </h1>
      <GuideContext path="/horses-comparison" />
      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Horse</th>
              <th className="px-4 py-2.5 font-semibold">Health</th>
              <th className="px-4 py-2.5 font-semibold">Stamina</th>
              <th className="px-4 py-2.5 font-semibold">Speed</th>
              <th className="px-4 py-2.5 font-semibold">Accel</th>
              <th className="px-4 py-2.5 font-semibold">Handling</th>
              <th className="px-4 py-2.5 font-semibold">Location / Access</th>
            </tr>
          </thead>
          <tbody>
            {HORSES_LIST.map((h) => (
              <tr key={h.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{h.name}</td>
                <td className="px-4 py-2 font-mono">{h.health}</td>
                <td className="px-4 py-2 font-mono">{h.stamina}</td>
                <td className="px-4 py-2 font-mono">{h.speed}</td>
                <td className="px-4 py-2 font-mono">{h.acceleration}</td>
                <td className="px-4 py-2">{h.handling}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{h.access}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
