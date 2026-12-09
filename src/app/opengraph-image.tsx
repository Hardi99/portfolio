import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

// Aperçu affiché quand un lien du site est partagé (LinkedIn, Slack, messageries).
// Couleurs du thème sombre, recopiées ici : ImageResponse ne lit pas les variables CSS.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0D0F14",
          color: "#F2F4F8",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#818CF8" }}>
          {`SOFTWARE ENGINEER · ${site.city.toUpperCase()}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ marginTop: 16, fontSize: 38, color: "#8C94A4" }}>
            Développeur full-stack · Next.js, TypeScript, PostgreSQL
          </div>
        </div>
        {site.availability ? (
          <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
            <div
              style={{ width: 16, height: 16, borderRadius: 8, background: "#A7F3D0", marginRight: 16 }}
            />
            {site.availability}
          </div>
        ) : (
          <div style={{ display: "flex" }} />
        )}
      </div>
    ),
    size,
  );
}
