import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer
      className="border-t py-8 text-xs"
      style={{
        backgroundColor: "var(--ap-footer-bg)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-muted)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              {SITE_CONFIG.name} (Steam App {SITE_CONFIG.steamAppId})
            </p>
            <p className="leading-relaxed">
              Unofficial fan-made Red Dead Redemption 2 hunting checklist and PC settings helper. Not affiliated with or endorsed by Rockstar Games.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/challenges-guide" className="hover:underline">Challenges</Link>
            <Link href="/hunting-weapons" className="hover:underline">Weapons</Link>
            <Link href="/exotics-hunting-requests" className="hover:underline">Exotics</Link>
            <Link href="/missable-content-checklist" className="hover:underline">Missables</Link>
            <Link href="/gold-bars-treasure-maps" className="hover:underline">Gold Bars</Link>
            <Link href="/trinkets-talismans" className="hover:underline">Trinkets</Link>
            <Link href="/best-saddles-comparison" className="hover:underline">Saddles</Link>
            <Link href="/collectibles-cheats-honor" className="hover:underline">Collectibles</Link>
            <Link href="/rdo-roles-gold-farming" className="hover:underline">RDO Gold</Link>
            <Link href="/pc-mods-best-weapons" className="hover:underline">Mods &amp; Guns</Link>
            <Link href="/pc-stutter-fix" className="hover:underline">Stutter Fix</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
