import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/rdo-roles-gold-farming", {
  title: "Red Dead Online Roles Order & Gold Farming Guide (2026)",
  description:
    "Best Red Dead Online role unlock order (Bounty Hunter first for gold) plus the 12-minute rule, Etta Doyle solo strategy, 2.5x daily streaks, and Award resets.",
});

const ROLES = [
  { order: "1", role: "Bounty Hunter", cost: "15 Gold Bars", paysGold: "Yes (Only Role)", note: "Unlocks active gold farming immediately; farm Etta Doyle at 12–30 min." },
  { order: "2", role: "Collector", cost: "15 Gold Bars", paysGold: "No (Cash & XP)", note: "Best cash and rank-up role for weapons, pamphlets, and saddles." },
  { order: "3", role: "Trader", cost: "15 Gold Bars", paysGold: "No (Cash)", note: "Solid camp income and prerequisite for unlocking Moonshiner." },
  { order: "4", role: "Moonshiner", cost: "19+ Gold Bars", paysGold: "No (Passive Cash)", note: "Strong mid-to-late passive cash once Trader is established." },
  { order: "5", role: "Naturalist", cost: "25 Gold Bars", paysGold: "No", note: "Save last for Wilderness Camp fast travel and completionists." },
] as const;

const FAQS = [
  { q: "Which Red Dead Online role actually pays Gold Bars?", a: "Only Bounty Hunter pays Gold Bars directly upon completing missions. Collector, Trader, and Moonshiner reward cash and XP." },
  { q: "What is the 12-minute rule for RDO gold farming?", a: "Bounty and Stranger mission payouts scale with elapsed mission time. Turning targets in around the 12-minute mark gives the strongest gold-per-minute efficiency before diminishing returns hit." },
];

export default function RdoRolesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Red Dead Online Roles &amp; Gold Farming Guide
      </h1>
      <GuideContext path="/rdo-roles-gold-farming" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Order</th>
              <th className="px-4 py-2.5 font-semibold">Role</th>
              <th className="px-4 py-2.5 font-semibold">Typical Cost</th>
              <th className="px-4 py-2.5 font-semibold">Direct Gold?</th>
              <th className="px-4 py-2.5 font-semibold">Strategy</th>
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r.role} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-mono">{r.order}</td>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{r.role}</td>
                <td className="px-4 py-2 font-mono">{r.cost}</td>
                <td className="px-4 py-2" style={{ color: r.order === "1" ? "var(--ap-accent)" : "var(--ap-muted)" }}>{r.paysGold}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>4 Fast Gold Farming Habits</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Keep at least 1 Daily Challenge alive every day to reach the <strong style={{ color: "var(--ap-text)" }}>2.5× streak multiplier</strong>.</li>
          <li>Time missions to hit the <strong style={{ color: "var(--ap-text)" }}>12-minute mark</strong> before handing in targets.</li>
          <li>Solo farm the <strong style={{ color: "var(--ap-text)" }}>Etta Doyle</strong> Legendary Bounty by waiting out her escape phase and hogtying her cleanly.</li>
          <li>Open Pause → Progress → <strong style={{ color: "var(--ap-text)" }}>Awards</strong> and reset completed gold buckles up to 10 times each for 0.4 Gold Bars per reset.</li>
        </ul>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
