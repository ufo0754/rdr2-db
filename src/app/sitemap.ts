import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/system-xml-generator`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/legend-of-the-east-satchel`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/trapper-pelts`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/camp-upgrades`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/pc-stutter-fix`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/horses-comparison`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/challenges-guide`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/hunting-weapons`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/exotics-hunting-requests`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/missable-content-checklist`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/gold-bars-treasure-maps`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/trinkets-talismans`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/best-saddles-comparison`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/collectibles-cheats-honor`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/rdo-roles-gold-farming`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/pc-mods-best-weapons`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
  ];
}
