import { ImageResponse } from "next/og";

export const alt = "Equinox Residences Abu Dhabi - AlMarkaz ADGM";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(160deg,#0d0d0f,#2b2723 65%,#8c7a5b)", color: "#f6f1e7" }}>
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#c9b48a" }}>ALMARKAZ ADGM / ABU DHABI</div>
        <div style={{ fontSize: 84, marginTop: 28, letterSpacing: 4 }}>EQUINOX RESIDENCES</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#d8cfbd" }}>At AlMarkaz ADGM. From AED 3.1M.</div>
        <div style={{ fontSize: 24, marginTop: 60, letterSpacing: 6, color: "#c9b48a" }}>REGISTER YOUR INTEREST</div>
      </div>
    ),
    size,
  );
}
