import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/pc-mods-best-weapons", {
  title: "RDR2 Essential PC Mods (LML, Rampage, WhyEm's) & Best Story Weapons",
  description:
    "Overview of essential RDR2 PC modding tools (Lenny's Mod Loader, Rampage Trainer, WhyEm's DLC) via Nexus Mods search links plus early free locations for Lancaster, Schofield, and M1899.",
});

const MODS = [
  { name: "Lenny's Mod Loader (LML)", role: "Core Mod Framework", desc: "Required base loader for texture, audio, clothing, and overhaul mods without modifying original archives.", url: "https://www.nexusmods.com/reddeadredemption2/search/?gsearch=Lenny%27s+Mod+Loader" },
  { name: "Rampage Trainer", role: "Story Mode Trainer", desc: "Feature-rich sandbox menu for weather, time, teleport, ped/animal spawning, and testing loadouts.", url: "https://www.nexusmods.com/reddeadredemption2/search/?gsearch=Rampage+Trainer" },
  { name: "WhyEm's DLC", role: "Cosmetic Expansion", desc: "Adds thousands of coats, vests, hair/beard styles, gunbelts, and saddles inspired by RDO.", url: "https://www.nexusmods.com/reddeadredemption2/search/?gsearch=WhyEm%27s+DLC" },
] as const;

const FAQS = [
  { q: "Does RDR2 DB host any mod files?", a: "No. We never re-host third-party DLLs or archives. Links below open Nexus Mods search results so you download directly from the original authors." },
  { q: "Where can I get the Lancaster Repeater and Schofield Revolver free early?", a: "Grab the Lancaster Repeater in Chapter 2 from the Rhodes gunsmith basement robbery, and the Schofield Revolver from the back room of the Valentine doctor's office." },
];

export default function PcModsBestWeaponsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Essential PC Mods &amp; Best Story Weapons
      </h1>
      <GuideContext path="/pc-mods-best-weapons" />
      <div className="grid gap-4 md:grid-cols-3">
        {MODS.map((m) => (
          <section key={m.name} className="flex flex-col justify-between gap-3 rounded-2xl border p-5 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
            <div className="space-y-1.5">
              <p className="font-semibold" style={{ color: "var(--ap-accent)" }}>{m.role}</p>
              <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{m.name}</h2>
              <p>{m.desc}</p>
            </div>
            <a href={m.url} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit rounded-lg border px-3 py-1.5 font-semibold hover:opacity-80" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
              Search on Nexus Mods
            </a>
          </section>
        ))}
      </div>
      <section className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Weapon</th>
              <th className="px-4 py-2.5 font-semibold">Role</th>
              <th className="px-4 py-2.5 font-semibold">Early / Best Access</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>Lancaster Repeater</td>
              <td className="px-4 py-2">S-Tier All-Around (14 rounds)</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Free in Ch. 2 — Rhodes gunsmith basement robbery</td>
            </tr>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>Schofield Revolver</td>
              <td className="px-4 py-2">High-Power Sidearm</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Free in Ch. 2 — Valentine doctor back room</td>
            </tr>
            <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
              <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>M1899 Pistol</td>
              <td className="px-4 py-2">Rapid Semi-Auto Dual Wield</td>
              <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>Chapter 4 — Saint Denis gunsmith</td>
            </tr>
          </tbody>
        </table>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
