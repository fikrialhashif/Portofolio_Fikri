"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { CampusArt as ArtKey } from "@/data/types";

/**
 * Ilustrasi animasi untuk Proyek Kampus (belum ada dokumentasi asli). Semua digambar dengan SVG,
 * animasi dengan CSS (kelas `ca-*` di globals.css). Bukan tangkapan layar aplikasinya.
 * viewBox 400×240. Bereaksi saat kartu disorot (`.campus-card:hover`).
 */
export function CampusArt({ art }: { art: ArtKey }) {
  const Art = ARTS[art];
  return <Art />;
}

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
    {children}
  </svg>
);

/* 1. Modul Sistem ISBN Pustaka: form pengajuan di browser + buku dengan barcode yang dipindai. */
function IsbnArt() {
  return (
    <Svg>
      <g className="ca-float">
        <rect x="34" y="34" width="210" height="172" rx="12" fill="#101a33" stroke="#2b3d6b" />
        <rect x="34" y="34" width="210" height="24" rx="12" fill="#17244a" />
        {[48, 60, 72].map((x, i) => (
          <circle key={x} cx={x} cy="46" r="3.5" fill={["#f87171", "#fbbf24", "#34d399"][i]} />
        ))}
        <rect x="92" y="41" width="130" height="10" rx="5" fill="#0b1226" />
        <text x="52" y="82" fill="#93c5fd" fontFamily="monospace" fontSize="10">
          Pengajuan ISBN
        </text>
        {[92, 122, 152].map((y, i) => (
          <g key={y}>
            <rect x="52" y={y} width="44" height="5" rx="2.5" fill="#33456f" />
            <rect x="52" y={y + 9} width="174" height="14" rx="4" fill="#0b1226" stroke="#2b3d6b" />
            <rect className="ca-type" style={{ animationDelay: `${i * 1.1}s` }} x="57" y={y + 14} width={[120, 90, 140][i]} height="4" rx="2" fill="#60a5fa" />
          </g>
        ))}
        <rect className="ca-pulse" x="160" y="182" width="66" height="16" rx="8" fill="#2563eb" />
        <rect x="174" y="188" width="38" height="4" rx="2" fill="#dbeafe" />
      </g>
      <g className="ca-book">
        <rect x="270" y="52" width="96" height="136" rx="6" fill="#1e3a8a" />
        <rect x="270" y="52" width="10" height="136" rx="3" fill="#172554" />
        <rect x="290" y="68" width="62" height="8" rx="4" fill="#93c5fd" />
        <rect x="290" y="82" width="44" height="5" rx="2.5" fill="#3b82f6" />
        <rect x="288" y="120" width="66" height="50" rx="3" fill="#f8fafc" />
        {Array.from({ length: 22 }, (_, i) => (
          <rect key={i} x={292 + i * 2.7} y="124" width={i % 3 === 0 ? 1.8 : 1} height="34" fill="#0f172a" />
        ))}
        <rect x="292" y="161" width="58" height="4" rx="2" fill="#94a3b8" />
        <rect className="ca-scan" x="282" y="122" width="78" height="2.5" rx="1" fill="#f43f5e" />
        <g className="ca-check">
          <circle cx="358" cy="60" r="13" fill="#22c55e" />
          <path d="M351 60l5 5 9-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </Svg>
  );
}

/* 2. Sumpah Palapa: adegan RPG 2D pixel-art dengan gapura candi, Gajah Mada berjalan, kotak dialog. */
function RpgArt() {
  const px = (x: number, y: number, c: string, w = 1, h = 1) => (
    <rect key={`${x}-${y}-${c}`} x={x * 6} y={y * 6} width={w * 6} height={h * 6} fill={c} />
  );
  return (
    <Svg>
      <rect width="400" height="240" fill="#141a3a" />
      {[
        [30, 20],
        [80, 40],
        [150, 14],
        [230, 34],
        [320, 18],
        [370, 44],
      ].map(([x, y], i) => (
        <rect key={i} className="ca-twinkle" style={{ animationDelay: `${i * 0.4}s` }} x={x} y={y} width="3" height="3" fill="#e0e7ff" />
      ))}
      <circle cx="340" cy="52" r="16" fill="#fde68a" opacity="0.9" />
      {/* gapura candi bentar (dua bagian), bata merah */}
      <g>
        {[
          [20, 12, 7, 18],
          [21, 9, 5, 3],
          [22, 7, 3, 2],
          [36, 12, 7, 18],
          [37, 9, 5, 3],
          [38, 7, 3, 2],
        ].map(([x, y, w, h]) => px(x, y, "#b4532a", w, h))}
        {[
          [20, 16, 7],
          [20, 22, 7],
          [36, 16, 7],
          [36, 22, 7],
        ].map(([x, y, w]) => px(x, y, "#8a3a1c", w, 1))}
      </g>
      {/* tanah */}
      {Array.from({ length: 67 }, (_, i) => px(i, 30, i % 2 ? "#3f7d3a" : "#4b9145"))}
      {Array.from({ length: 67 }, (_, i) => px(i, 31, i % 3 ? "#6b4a2b" : "#5a3d22", 1, 9))}
      {/* Gajah Mada pixel: jalan bolak-balik, melompat saat kartu disorot */}
      <g className="ca-walk">
        <g className="ca-hop">
          {px(10, 22, "#fbbf24", 3, 1)}
          {px(10, 23, "#f2c28b", 3, 2)}
          {px(11, 24, "#1f2937")}
          {px(9, 25, "#b91c1c", 5, 3)}
          {px(10, 28, "#1e3a8a", 1, 2)}
          {px(12, 28, "#1e3a8a", 1, 2)}
          {px(14, 25, "#9ca3af", 1, 4)}
        </g>
      </g>
      {/* HP / MP */}
      <rect x="12" y="12" width="92" height="30" rx="4" fill="#0b1026" stroke="#e0e7ff" strokeWidth="2" />
      <rect x="20" y="19" width="76" height="6" fill="#3f1d1d" />
      <rect className="ca-hp" x="20" y="19" width="76" height="6" fill="#ef4444" />
      <rect x="20" y="29" width="76" height="6" fill="#1e1b4b" />
      <rect x="20" y="29" width="52" height="6" fill="#6366f1" />
      {/* dialog */}
      <rect x="16" y="190" width="368" height="40" rx="4" fill="#0b1026" stroke="#e0e7ff" strokeWidth="2" />
      <text x="28" y="206" fill="#fbbf24" fontFamily="monospace" fontSize="10" fontWeight="bold">
        GAJAH MADA
      </text>
      <clipPath id="ca-rpg-type">
        <rect className="ca-typeline" x="28" y="210" width="340" height="14" />
      </clipPath>
      <text x="28" y="221" fill="#e0e7ff" fontFamily="monospace" fontSize="11" clipPath="url(#ca-rpg-type)">
        &quot;Lamun huwus kalah Nusantara, isun amukti palapa.&quot;
      </text>
      <rect className="ca-blink" x="368" y="218" width="6" height="6" fill="#e0e7ff" />
    </Svg>
  );
}

/* 3. InterCare: dashboard ISP dengan sinyal Wi-Fi, paket internet, grafik transaksi, pelanggan. */
function IspArt() {
  return (
    <Svg>
      <rect x="20" y="20" width="360" height="200" rx="14" fill="#0f172f" stroke="#26365f" />
      <rect x="20" y="20" width="70" height="200" rx="14" fill="#131d3b" />
      {[52, 78, 104, 130].map((y, i) => (
        <rect key={y} x="34" y={y} width="42" height="8" rx="4" fill={i === 0 ? "#3b82f6" : "#26365f"} />
      ))}
      {/* Wi-Fi */}
      <g transform="translate(130 74)">
        {[30, 21, 12].map((r, i) => (
          <path
            key={r}
            className="ca-wave"
            style={{ animationDelay: `${(2 - i) * 0.25}s` }}
            d={`M${-r} ${-r * 0.2}A${r} ${r} 0 0 1 ${r} ${-r * 0.2}`}
            transform={`translate(0 ${r * 0.55})`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
        <circle cx="0" cy="22" r="4.5" fill="#22d3ee" />
      </g>
      {/* paket */}
      {[0, 1, 2].map((i) => (
        <g key={i} className="ca-pop" style={{ animationDelay: `${i * 0.2}s` }}>
          <rect x={176 + i * 64} y="44" width="56" height="56" rx="10" fill={i === 1 ? "#1d4ed8" : "#172554"} stroke="#2b4aa0" />
          <rect x={186 + i * 64} y="56" width="24" height="5" rx="2.5" fill="#93c5fd" />
          {[0, 1, 2].map((b) => (
            <rect key={b} x={186 + i * 64 + b * 9} y={88 - (b + 1) * 6 - i * 3} width="6" height={(b + 1) * 6 + i * 3} rx="2" fill="#38bdf8" />
          ))}
        </g>
      ))}
      {/* grafik transaksi */}
      <rect x="106" y="118" width="170" height="88" rx="10" fill="#131d3b" />
      {[30, 46, 38, 60, 52, 70, 64].map((h, i) => (
        <rect
          key={i}
          className="ca-bar"
          style={{ animationDelay: `${i * 0.12}s` }}
          x={118 + i * 22}
          y={196 - h}
          width="14"
          height={h}
          rx="3"
          fill={i === 5 ? "#60a5fa" : "#2563eb"}
        />
      ))}
      {/* pelanggan */}
      <rect x="286" y="118" width="80" height="88" rx="10" fill="#131d3b" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="ca-slide" style={{ animationDelay: `${i * 0.35}s` }}>
          <circle cx="300" cy={134 + i * 19} r="6" fill={["#f472b6", "#34d399", "#fbbf24", "#a78bfa"][i]} />
          <rect x="311" y={131 + i * 19} width="44" height="6" rx="3" fill="#33456f" />
        </g>
      ))}
    </Svg>
  );
}

/* 4. Sick Building Syndrome: ESP32 + DHT22, data mengalir lewat kabel ke grafik suhu & kelembapan. */
function IotArt() {
  return (
    <Svg>
      {/* ESP32 */}
      <g transform="translate(26 54)">
        <rect width="120" height="134" rx="8" fill="#0d3b66" stroke="#1f5f99" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i}>
            <rect x="-6" y={12 + i * 10} width="8" height="4" fill="#d4d4d8" />
            <rect x="118" y={12 + i * 10} width="8" height="4" fill="#d4d4d8" />
          </g>
        ))}
        <rect x="24" y="14" width="72" height="62" rx="4" fill="#a1a1aa" />
        <rect x="30" y="20" width="60" height="50" rx="3" fill="#d4d4d8" />
        <text x="60" y="49" textAnchor="middle" fill="#3f3f46" fontFamily="monospace" fontSize="11" fontWeight="bold">
          ESP32
        </text>
        <path d="M30 4h8v6h8V4h8v6h8V4h8v6h8V4h8" stroke="#fbbf24" strokeWidth="2" fill="none" />
        <circle className="ca-led" cx="100" cy="112" r="5" fill="#22c55e" />
        <rect x="40" y="100" width="40" height="22" rx="3" fill="#18181b" />
      </g>
      {/* DHT22 */}
      <g transform="translate(176 36)">
        <rect width="58" height="74" rx="6" fill="#e2e8f0" />
        {Array.from({ length: 4 }, (_, r) =>
          Array.from({ length: 3 }, (_, c) => <rect key={`${r}${c}`} x={10 + c * 14} y={10 + r * 14} width="9" height="9" rx="2" fill="#94a3b8" />),
        )}
        {[14, 26, 38].map((x) => (
          <rect key={x} x={x} y="74" width="3" height="14" fill="#a1a1aa" />
        ))}
      </g>
      {/* kabel dengan data mengalir */}
      {[
        ["M152 92C166 92 168 130 191 124", "#ef4444"],
        ["M152 108C170 108 176 140 203 124", "#22c55e"],
        ["M152 124C176 124 184 150 215 124", "#fbbf24"],
      ].map(([d, c]) => (
        <g key={d}>
          <path d={d} stroke={c} strokeWidth="3" fill="none" opacity="0.5" />
          <path className="ca-flow" d={d} stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="4 14" strokeLinecap="round" />
        </g>
      ))}
      {/* panel pembacaan */}
      <g transform="translate(250 40)">
        <rect width="132" height="160" rx="12" fill="#0f172f" stroke="#26365f" />
        <circle className="ca-led" cx="116" cy="16" r="4" fill="#ef4444" />
        <text x="14" y="38" fill="#fca5a5" fontFamily="monospace" fontSize="20" fontWeight="bold">
          26°C
        </text>
        <text x="14" y="64" fill="#7dd3fc" fontFamily="monospace" fontSize="20" fontWeight="bold">
          61%
        </text>
        <rect x="14" y="74" width="104" height="6" rx="3" fill="#1e293b" />
        <rect className="ca-therm" x="14" y="74" width="104" height="6" rx="3" fill="url(#ca-heat)" />
        <defs>
          <linearGradient id="ca-heat" x1="0" x2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#f87171" />
          </linearGradient>
          <clipPath id="ca-iot-chart">
            <rect x="10" y="90" width="112" height="60" />
          </clipPath>
        </defs>
        <g clipPath="url(#ca-iot-chart)">
          <path
            className="ca-scroll"
            d="M10 130l14-10 14 6 14-16 14 8 14-12 14 10 14-6 14 8 14-14 14 6 14-10 14 8 14-12 14 10 14-6"
            stroke="#f87171"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            className="ca-scroll"
            d="M10 140l14-4 14 6 14-8 14 4 14-6 14 8 14-4 14 2 14-8 14 6 14-4 14 6 14-8 14 4 14-2"
            stroke="#38bdf8"
            strokeWidth="2.5"
            fill="none"
          />
        </g>
      </g>
    </Svg>
  );
}

/* 5. Prediksi Energi Listrik: data aktual tergambar, garis prediksi + pita keyakinan, jaringan saraf. */
function EnergyArt() {
  const nodes = [
    [292, 40],
    [292, 70],
    [292, 100],
    [332, 52],
    [332, 88],
    [372, 70],
  ];
  const edges = [
    [0, 3],
    [0, 4],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 4],
    [3, 5],
    [4, 5],
  ];
  return (
    <Svg>
      <path d="M36 30v176h330" stroke="#33456f" strokeWidth="2" fill="none" />
      {[70, 110, 150].map((y) => (
        <path key={y} d={`M36 ${y}h330`} stroke="#1e2a4a" strokeDasharray="4 6" />
      ))}
      <path d="M210 150C236 132 262 128 288 112C314 96 336 104 360 84V128C336 142 314 140 288 150C262 160 236 162 210 162Z" fill="#a78bfa" opacity="0.18" />
      <path
        className="ca-draw"
        pathLength={100}
        d="M40 176C58 160 70 168 86 150C102 132 116 150 132 138C148 126 162 144 178 128C194 112 202 140 210 156"
        stroke="#fbbf24"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        className="ca-draw ca-draw-late"
        pathLength={100}
        d="M210 156C236 140 262 140 288 130C314 120 336 118 360 106"
        stroke="#a78bfa"
        strokeWidth="3.5"
        fill="none"
        strokeDasharray="7 6"
        strokeLinecap="round"
      />
      <circle className="ca-pulse" cx="210" cy="156" r="5" fill="#fff" />
      <path d="M210 40v166" stroke="#a78bfa" strokeDasharray="3 5" opacity="0.6" />
      {/* petir */}
      <path className="ca-bolt" d="M70 34l-18 34h16l-8 30 26-40H70l10-24z" fill="#fbbf24" />
      {/* jaringan saraf */}
      {edges.map(([a, b], i) => (
        <path
          key={i}
          className="ca-signal"
          style={{ animationDelay: `${(i % 4) * 0.3}s` }}
          d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`}
          stroke="#818cf8"
          strokeWidth="1.5"
          strokeDasharray="3 9"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} className="ca-node" style={{ animationDelay: `${i * 0.2}s` }} cx={x} cy={y} r="7" fill="#312e81" stroke="#a5b4fc" strokeWidth="2" />
      ))}
    </Svg>
  );
}

/* 6. Pemetaan Risiko Genangan Air: peta GIS abstrak, sungai mengalir, zona risiko, pin, legenda. */
function GisArt() {
  return (
    <Svg>
      <defs>
        {[
          ["ca-r-hi", "#ef4444"],
          ["ca-r-md", "#f59e0b"],
          ["ca-r-lo", "#22c55e"],
        ].map(([id, c]) => (
          <radialGradient key={id} id={id}>
            <stop offset="0" stopColor={c} stopOpacity="0.7" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      <path d="M18 40C80 18 160 30 220 22S350 30 384 50V214C320 226 240 214 170 222S60 220 18 206Z" fill="#12213d" stroke="#26365f" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${40 + i * 12} ${60 + i * 10}C120 ${40 + i * 14} 200 ${90 + i * 8} 360 ${60 + i * 12}`} stroke="#1f3358" fill="none" />
      ))}
      {[90, 150, 230, 300].map((x) => (
        <path key={x} d={`M${x} 30V220`} stroke="#1a2b4c" strokeDasharray="2 6" />
      ))}
      <path d="M18 150C70 130 110 170 170 150S270 110 384 140" stroke="#1d4ed8" strokeWidth="12" fill="none" opacity="0.7" />
      <path className="ca-flow" d="M18 150C70 130 110 170 170 150S270 110 384 140" stroke="#93c5fd" strokeWidth="3" fill="none" strokeDasharray="6 12" />
      {[
        [150, 140, "ca-r-hi", 46],
        [270, 122, "ca-r-md", 38],
        [90, 92, "ca-r-lo", 34],
      ].map(([x, y, id, r], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r={r as number} fill={`url(#${id})`} />
          <circle
            className="ca-ripple"
            style={{ animationDelay: `${i * 0.6}s` }}
            cx={x as number}
            cy={y as number}
            r={(r as number) * 0.5}
            fill="none"
            stroke={["#fca5a5", "#fcd34d", "#86efac"][i]}
            strokeWidth="2"
          />
        </g>
      ))}
      <g className="ca-pin">
        <path d="M150 128c-10 0-17-7-17-16 0-12 17-28 17-28s17 16 17 28c0 9-7 16-17 16z" fill="#ef4444" />
        <circle cx="150" cy="111" r="6" fill="#fff" />
      </g>
      <g transform="translate(30 186)">
        <rect width="150" height="24" rx="6" fill="#0b1226" opacity="0.9" />
        {[
          ["#22c55e", "Rendah"],
          ["#f59e0b", "Sedang"],
          ["#ef4444", "Tinggi"],
        ].map(([c, t], i) => (
          <g key={t} transform={`translate(${8 + i * 47} 8)`}>
            <rect width="8" height="8" rx="2" fill={c} />
            <text x="11" y="7.5" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">
              {t}
            </text>
          </g>
        ))}
      </g>
      <g transform="translate(352 72)">
        <circle r="16" fill="#0b1226" stroke="#33456f" />
        <g className="ca-compass">
          <path d="M0-12L4 0H-4z" fill="#ef4444" />
          <path d="M0 12L4 0H-4z" fill="#94a3b8" />
        </g>
        <text y="-20" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">
          N
        </text>
      </g>
    </Svg>
  );
}

/* 7. Virus Hunter: virus melayang di aliran darah; klik/ketuk virus untuk menembaknya (skor). */
function VirusArt() {
  const [score, setScore] = useState(0);
  const [popped, setPopped] = useState<number | null>(null);
  const busy = useRef(false);
  const viruses = [
    [86, 84, 22, "#a3e635"],
    [210, 140, 28, "#f472b6"],
    [320, 70, 20, "#22d3ee"],
  ] as const;

  const hit = (e: PointerEvent<SVGSVGElement>) => {
    const t = (e.target as Element).closest("[data-virus]");
    if (!t || busy.current) return;
    busy.current = true;
    setPopped(Number(t.getAttribute("data-virus")));
    setScore((s) => s + 10);
    window.setTimeout(() => {
      setPopped(null);
      busy.current = false;
    }, 650);
  };

  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden onPointerDown={hit}>
      <defs>
        {viruses.map(([, , , c], i) => (
          <radialGradient key={i} id={`ca-v${i}`} cx="0.35" cy="0.35">
            <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="0.35" stopColor={c} />
            <stop offset="1" stopColor="#1e1b4b" />
          </radialGradient>
        ))}
        <radialGradient id="ca-rbc" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#fca5a5" />
          <stop offset="1" stopColor="#7f1d1d" />
        </radialGradient>
        <radialGradient id="ca-wbc" cx="0.35" cy="0.35">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#94a3b8" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill="#1a0b1f" />
      {[
        [40, 190, 0],
        [140, 40, 1],
        [300, 190, 2],
        [370, 140, 3],
      ].map(([x, y, i]) => (
        <g key={i} className="ca-drift" style={{ animationDelay: `${i * -1.5}s` }}>
          <ellipse cx={x} cy={y} rx="24" ry="14" fill="url(#ca-rbc)" />
          <ellipse cx={x} cy={y} rx="10" ry="5" fill="#7f1d1d" opacity="0.6" />
        </g>
      ))}
      <g className="ca-chase">
        <circle cx="150" cy="200" r="20" fill="url(#ca-wbc)" />
        <circle cx="146" cy="196" r="7" fill="#c4b5fd" opacity="0.8" />
      </g>
      {viruses.map(([x, y, r, ], i) => (
        <g key={i} data-virus={i} className={`ca-virus ${popped === i ? "ca-popped" : ""}`} style={{ animationDelay: `${i * -2}s`, cursor: "crosshair" }}>
          <g className="ca-spin" style={{ transformOrigin: `${x}px ${y}px` }}>
            {Array.from({ length: 10 }, (_, k) => {
              const a = (k / 10) * Math.PI * 2;
              return (
                <g key={k}>
                  <line x1={x + Math.cos(a) * r} y1={y + Math.sin(a) * r} x2={x + Math.cos(a) * (r + 9)} y2={y + Math.sin(a) * (r + 9)} stroke={viruses[i][3]} strokeWidth="2.5" />
                  <circle cx={x + Math.cos(a) * (r + 10)} cy={y + Math.sin(a) * (r + 10)} r="3" fill={viruses[i][3]} />
                </g>
              );
            })}
            <circle cx={x} cy={y} r={r} fill={`url(#ca-v${i})`} />
          </g>
        </g>
      ))}
      <g className="ca-reticle">
        <circle cx="210" cy="140" r="40" fill="none" stroke="#fde047" strokeWidth="1.5" strokeDasharray="6 6" />
        <path d="M210 92v14M210 174v14M162 140h14M244 140h14" stroke="#fde047" strokeWidth="2" />
      </g>
      <rect x="12" y="12" width="110" height="26" rx="6" fill="#000" opacity="0.5" />
      <text x="22" y="30" fill="#fde047" fontFamily="monospace" fontSize="13" fontWeight="bold">
        SCORE {String(score).padStart(4, "0")}
      </text>
      <text x="388" y="228" textAnchor="end" fill="#f9a8d4" fontFamily="monospace" fontSize="9" opacity="0.8">
        tap a virus
      </text>
    </svg>
  );
}

/* 8. Animasi Future Library: buku melayang mengorbit di atas lantai grid hologram. */
function LibraryArt() {
  const books = ["#60a5fa", "#a78bfa", "#f472b6", "#34d399", "#fbbf24", "#22d3ee"];
  return (
    <Svg>
      <defs>
        <linearGradient id="ca-holo" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* lantai grid perspektif */}
      <g stroke="#1e3a8a" strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={`v${i}`} d={`M200 150L${-100 + i * 50} 240`} />
        ))}
        {[160, 174, 192, 216].map((y) => (
          <path key={y} d={`M0 ${y}H400`} />
        ))}
      </g>
      <path d="M150 150h100l20 60H130z" fill="url(#ca-holo)" />
      <ellipse className="ca-ring" cx="200" cy="150" rx="70" ry="12" fill="none" stroke="#22d3ee" strokeWidth="2" />
      {/* rak tengah */}
      <g transform="translate(176 66)">
        <rect width="48" height="84" rx="4" fill="#0f1a36" stroke="#22d3ee" strokeOpacity="0.6" />
        {[16, 40, 64].map((y) => (
          <g key={y}>
            <rect x="4" y={y} width="40" height="2" fill="#22d3ee" opacity="0.6" />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={7 + k * 9} y={y - 12} width="6" height="12" rx="1" fill={books[(k + y) % books.length]} opacity="0.85" />
            ))}
          </g>
        ))}
      </g>
      {/* buku mengorbit */}
      <g transform="translate(200 108) scale(1 0.36)">
        <g className="ca-orbit">
          {books.map((c, i) => {
            const a = (i / books.length) * Math.PI * 2;
            return (
              <g key={c} transform={`translate(${Math.cos(a) * 150} ${Math.sin(a) * 150})`}>
                {/* Putaran balik supaya buku tetap tegak, lalu skala balik dari elips. */}
                <g className="ca-counter">
                  <g transform="scale(1 2.78)">
                    <rect x="-9" y="-12" width="18" height="24" rx="2" fill={c} />
                    <rect x="-9" y="-12" width="3" height="24" fill="#0b1226" opacity="0.45" />
                    <rect x="-3" y="-6" width="9" height="2" rx="1" fill="#fff" opacity="0.7" />
                  </g>
                </g>
              </g>
            );
          })}
        </g>
      </g>
      {Array.from({ length: 10 }, (_, i) => (
        <circle
          key={i}
          className="ca-rise"
          style={{ animationDelay: `${(i * 0.37) % 3}s` }}
          cx={60 + ((i * 37) % 280)}
          cy="210"
          r={1.5 + (i % 3)}
          fill="#a5f3fc"
        />
      ))}
    </Svg>
  );
}

const ARTS: Record<ArtKey, () => ReactNode> = {
  isbn: IsbnArt,
  rpg: RpgArt,
  isp: IspArt,
  iot: IotArt,
  energy: EnergyArt,
  gis: GisArt,
  virus: VirusArt,
  library: LibraryArt,
};
