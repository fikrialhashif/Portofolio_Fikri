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
        background: "#0E0E10",
        color: "#EDEDED",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#FF7A1A",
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
                border: "2px solid #2A2A2F",
                borderRadius: 10,
                padding: "8px 18px",
                fontSize: 26,
                color: "#A1A1AA",
              }}
            >
              {t}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
          FIKRI AL HASHIF<span style={{ color: "#FF7A1A" }}>.</span>
        </div>
      </div>
    </div>,
    ogSize,
  );
}
