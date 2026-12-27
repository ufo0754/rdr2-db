export const SITE_CONFIG = {
  name: "RDR2 DB",
  gameName: "Red Dead Redemption 2",
  fullName: "RDR2 DB — 3-Star Perfect Pelt Tracker, Satchel Checklist & system.xml Generator",
  url: "https://www.rdr2db.com",
  description:
    "No-login Red Dead Redemption 2 companion tools: track all 21 perfect pelts for the Legend of the East Satchel, Pearson camp upgrades, Trapper outfits, and generate optimized PC system.xml presets.",
  email: "hello@rdr2db.com",
  themeKey: "rdr2_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zzjxxuvpus",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "1174180",
  indexNowKey: "e4b8c2a19f0d4736b5e9a1c3d8f20461",
} as const;
