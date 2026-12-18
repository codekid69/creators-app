import { ImageResponse } from "next/og";

export const alt = "Creators.app: login and bookings flows";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#18171D",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#FFFFFF" }} />
          <div style={{ fontSize: 40, fontWeight: 600 }}>Creators.app</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
            Get booked for 1:1 calls by fans and brands
          </div>
          <div style={{ fontSize: 30, color: "#A6A6AD" }}>
            Login, onboarding and bookings flows · 45 screens built from Figma
          </div>
        </div>
      </div>
    ),
    size,
  );
}
