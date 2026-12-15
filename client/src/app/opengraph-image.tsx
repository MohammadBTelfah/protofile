import { ImageResponse } from "next/og";

// Social preview card (1200×630) shown when the site link is shared.
export const alt = "Mohammad Telfah, full-stack developer";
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
          padding: 80,
          background: "#fafafa",
          color: "#171717",
        }}
      >
        {/* Monogram, same as the site header */}
        <div
          style={{
            width: 88,
            height: 88,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#171717",
            color: "#ffffff",
            borderRadius: 20,
            fontSize: 36,
            fontWeight: 600,
          }}
        >
          MT
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Mohammad Telfah
          </div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#525252" }}>
            Full-stack developer building web and mobile apps
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 28,
            color: "#737373",
          }}
        >
          <span>mohammad-portfolio-nu.vercel.app</span>

          {/* Signature: the Jordan flag stripes from the hero */}
          <div style={{ display: "flex", width: 120, height: 12, borderRadius: 6, overflow: "hidden" }}>
            <div style={{ flex: 1, background: "#000000" }} />
            <div style={{ flex: 1, background: "#e5e5e5" }} />
            <div style={{ flex: 1, background: "#007a3d" }} />
            <div style={{ width: 24, background: "#ce1126" }} />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
