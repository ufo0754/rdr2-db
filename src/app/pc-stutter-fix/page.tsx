import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/pc-stutter-fix", {
  title: "RDR2 PC Stutter, Vulkan & ERR_GFX_STATE Crash Fix (2026)",
  description:
    "Fix Red Dead Redemption 2 stuttering, low 1% FPS in Saint Denis, and ERR_GFX_STATE crashes using pipeline cache cleanup and safe launch flags.",
});

const FAQS = [
  {
    q: "How do I fix ERR_GFX_STATE crashes in RDR2?",
    a: "Close the game, delete all files starting with sga_ inside Documents\\Rockstar Games\\Red Dead Redemption 2\\Settings\\, then add -ignorepipelinecache to Steam or Rockstar Launcher launch options.",
  },
];

export default function PcStutterFixPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 PC Stutter &amp; ERR_GFX_STATE Fix
      </h1>
      <GuideContext path="/pc-stutter-fix" />
      <section
        className="space-y-4 rounded-2xl border p-6 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Quick 3-Step Checklist</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Delete cached <code className="font-mono">sga_*</code> files from <code className="break-all font-mono">Documents\Rockstar Games\Red Dead Redemption 2\Settings\</code>.</li>
          <li>Add <code className="font-mono">-ignorepipelinecache</code> to Steam Launch Options to stop corrupted shader state crashes.</li>
          <li>Switch API to <strong>Vulkan</strong> and set <code className="font-mono">treeTessellationEnabled</code> to <strong>false</strong> via our <Link href="/system-xml-generator" className="underline">system.xml generator</Link>.</li>
        </ol>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
