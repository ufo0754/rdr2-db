"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Pelt Tracker" },
  { href: "/system-xml-generator", label: "system.xml" },
  { href: "/legend-of-the-east-satchel", label: "Satchel" },
  { href: "/trapper-pelts", label: "Trapper" },
  { href: "/camp-upgrades", label: "Camp" },
  { href: "/horses-comparison", label: "Horses" },
] as const;

export function Navbar() {
  const pathname = usePathname() || "/";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{ backgroundColor: "var(--ap-nav-bg)", borderColor: "var(--ap-border)" }}
    >
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"
          style={{ color: "var(--ap-text)" }}
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold tracking-tight"
            style={{ backgroundColor: "var(--ap-accent)", color: "#fff" }}
          >
            R2
          </span>
          <span className="text-[13px] font-semibold tracking-tight">{SITE_CONFIG.name}</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="flex items-center gap-3 sm:gap-4" aria-label="Primary navigation">
            {NAV_LINKS.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    if (active) e.preventDefault();
                  }}
                  className={`${idx >= 3 ? "hidden md:inline" : "inline"} text-xs font-medium transition-opacity hover:opacity-80`}
                  style={{
                    color: active ? "var(--ap-accent)" : "var(--ap-text)",
                    textDecoration: active ? "underline" : "none",
                    textUnderlineOffset: "5px",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
