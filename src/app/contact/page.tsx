import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/contact", {
  title: "Contact",
  description: `Contact ${SITE_CONFIG.name} to report data corrections or tool suggestions.`,
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>Contact</h1>
      <p>Found a pelt count correction, weapon mismatch, or want to suggest a new checklist? Reach us at <a className="underline" href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.</p>
    </div>
  );
}
