import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { SystemXmlClient } from "@/components/SystemXmlClient";

export const metadata = pageMetadata("/system-xml-generator", {
  title: "RDR2 system.xml FPS Generator & Vulkan/DX12 Preset Tool",
  description:
    "Generate optimized Red Dead Redemption 2 PC system.xml presets based on GPU VRAM (4GB-16GB+), resolution, Vulkan vs DX12 API, and target FPS priority.",
});

const FAQS = [
  {
    q: "Where is the RDR2 system.xml file located on Windows?",
    a: "Find it under Documents\\Rockstar Games\\Red Dead Redemption 2\\Settings\\system.xml. Always make a backup copy before replacing settings.",
  },
  {
    q: "Should I pick Vulkan or DirectX 12 in RDR2?",
    a: "Vulkan is recommended for most GPUs because it enables async compute and generally smoother frame pacing. Test DX12 only if you encounter driver-specific Vulkan crashes.",
  },
];

export default function SystemXmlPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
          RDR2 system.xml FPS Generator
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>
          Select your GPU VRAM, target resolution, graphics API, and priority to generate a clean, copy-ready XML snippet with no bloated third-party downloads.
        </p>
      </div>

      <SystemXmlClient />
      <GuideContext path="/system-xml-generator" />

      <section className="space-y-3 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Highest FPS Impact Settings Explained
        </h2>
        <div
          className="overflow-x-auto rounded-xl border"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <table className="w-full min-w-[480px] text-left text-xs">
            <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
              <tr>
                <th className="px-4 py-2 font-semibold">XML Tag</th>
                <th className="px-4 py-2 font-semibold">Recommended</th>
                <th className="px-4 py-2 font-semibold">Why It Matters</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-mono">textureQuality</td>
                <td className="px-4 py-2">Ultra (8GB+) / High (6GB)</td>
                <td className="px-4 py-2">Low GPU cost with massive visual clarity difference.</td>
              </tr>
              <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-mono">volumetricsQuality</td>
                <td className="px-4 py-2">Low or Medium</td>
                <td className="px-4 py-2">Biggest single FPS saver in fog and forest scenes.</td>
              </tr>
              <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-mono">treeTessellationEnabled</td>
                <td className="px-4 py-2">false</td>
                <td className="px-4 py-2">Eliminates steep CPU/GPU drops in dense woods.</td>
              </tr>
              <tr className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-mono">waterPhysics</td>
                <td className="px-4 py-2">1 or 2</td>
                <td className="px-4 py-2">Heavy drop near rivers when maxed at 4.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <GuideFaq items={FAQS} />
    </div>
  );
}
