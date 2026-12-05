import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Gambar preview link: latar gelap, label oranye, judul besar, tag stack. Bukan screenshot. */
export function renderOg({ label, title, tags }: { label: string; title: string; tags: string[] }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#050510",
        color: "#F1F5F9",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#3B82F6",
          fontSize: 30,
          fontFamily: "monospace",
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 28 ? 76 : 96,
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: -2,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: 14 }}>
          {tags.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                border: "2px solid #1C2440",
                borderRadius: 10,
                padding: "8px 18px",
                fontSize: 26,
                color: "#94A3B8",
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
          FIKRI AL HASHIF<span style={{ color: "#3B82F6" }}>.</span>
        </div>
      </div>
    </div>,
    ogSize,
  );
}
