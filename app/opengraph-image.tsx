import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Lumen — Pilotage d’équipe, en toute clarté";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image Open Graph générée à la volée. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #F7F4ED 0%, #E8D5A3 100%)",
          color: "#1B2A4A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "#1B2A4A",
            }}
          />
          Lumen
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 64,
            fontWeight: 650,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Pilotage d’équipe, en toute clarté
        </div>
        <div style={{ marginTop: 24, fontSize: 28, color: "#5C6170" }}>
          Objectifs, charge et décisions — dans un seul tableau de bord.
        </div>
      </div>
    ),
    size,
  );
}
