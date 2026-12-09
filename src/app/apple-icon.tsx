import { ImageResponse } from "next/og";

// Icône d'écran d'accueil iOS (le SVG n'y est pas pris en charge).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D0F14",
          color: "#818CF8",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        HT
      </div>
    ),
    size,
  );
}
