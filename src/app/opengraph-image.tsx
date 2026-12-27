import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "RDR2 DB — 3-Star Perfect Pelt Tracker & system.xml Generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 76,
        color: "#f8f1e7",
        backgroundColor: "#120d0a",
        justifyContent: "space-between",
        borderLeft: "22px solid #d97706",
      }}
    >
      <div style={{ display: "flex", color: "#d97706", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>
        HUNTING CHECKLIST · STEAM APP 1174180
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#e5d3bc", fontSize: 38 }}>
          21 Satchel Pelts Tracker · Camp Upgrades · system.xml FPS Tool
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#b8a38d" }}>
        rdr2db.com
      </div>
    </div>,
    size
  );
}
