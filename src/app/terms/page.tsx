import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Use",
  description: `Terms of use for ${SITE_CONFIG.name}.`,
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>Terms of Use</h1>
      <p>Tools and checklists on {SITE_CONFIG.name} are provided as-is for informational purposes. Always back up your own game configuration files (such as system.xml) before modifying them.</p>
    </div>
  );
}
