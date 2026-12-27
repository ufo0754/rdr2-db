import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_CONFIG.name}. Checklist progress stays locally in your browser.`,
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>Privacy Policy</h1>
      <p>{SITE_CONFIG.name} does not require account registration. Checklist ticks and theme preferences are stored locally in your browser via localStorage.</p>
      <p>We may use privacy-respecting analytics (such as Google Analytics 4 and Microsoft Clarity) to measure aggregate feature usage and improve tool reliability. We never transmit custom form text or personal identity data.</p>
    </div>
  );
}
