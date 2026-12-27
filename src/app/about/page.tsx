import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About",
  description: `About ${SITE_CONFIG.name}, an unofficial Red Dead Redemption 2 hunting checklist and PC settings helper.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>About {SITE_CONFIG.name}</h1>
      <p>{SITE_CONFIG.name} is an independent, fan-made Red Dead Redemption 2 companion focused on fast, no-login second-screen checklists and clean PC configuration helpers.</p>
      <p>We are not affiliated with, sponsored by, or endorsed by Rockstar Games or Take-Two Interactive. All game trademarks belong to their respective owners.</p>
    </div>
  );
}
