import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt =
  "Sabrian Eka Putra — HR Administration, IT Support & Information Systems";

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
          backgroundColor: "#0B1220",
          color: "#F5F6F8",
          padding: "64px 72px",
          borderBottom: "10px solid #4263EB",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(245,246,248,0.16)",
            paddingBottom: "22px",
            fontSize: "18px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#38BDF8",
          }}
        >
          <span>SABRIAN EKA PUTRA · RIAN</span>
          <span>BANDAR LAMPUNG, INDONESIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              lineHeight: 1.06,
              fontWeight: 700,
              color: "#F5F6F8",
            }}
          >
            People. Processes. Data. Technology.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.35,
              color: "#A6B0C2",
            }}
          >
            Human Resources Administrator &amp; IT Support · Information Systems Graduate
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245,246,248,0.16)",
            paddingTop: "24px",
            fontSize: "22px",
          }}
        >
          <span style={{ color: "#38BDF8", fontStyle: "italic" }}>
            &ldquo;Your expectations are my daily side quests.&rdquo;
          </span>
          <span style={{ color: "#F5F6F8" }}>linkedin.com/in/sabrianeka</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
