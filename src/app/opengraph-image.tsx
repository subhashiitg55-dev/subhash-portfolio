import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — Engineering Intelligence. Building What's Next.`;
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
          padding: 72,
          background: "radial-gradient(ellipse 70% 60% at 50% 0%, #1d2150 0%, #07080b 70%)",
          color: "#e9ebf1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#8088ff", letterSpacing: 4 }}>SUBHASH SALUNKHE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Engineering Intelligence.</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#8088ff" }}>Building What&apos;s Next.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9aa1b0" }}>
          {profile.role} · {profile.education}
        </div>
      </div>
    ),
    size,
  );
}
