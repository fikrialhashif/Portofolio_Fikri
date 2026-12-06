"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { ProjectArt as ArtKey } from "@/data/types";

/**
 * Ilustrasi animasi untuk proyek magang. Semua digambar sendiri dengan SVG dan data contoh
 * (nama vendor, ruangan, angka) — bukan tangkapan layar aplikasi perusahaan. Animasi memakai
 * kelas `ca-*` di globals.css dan berhenti saat di luar layar.
 */
export function ProjectArt({ art, className = "" }: { art: ArtKey; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Art = ARTS[art];
  return (
    <div ref={ref} className={`campus-art relative ${className}`}>
      <Art />
    </div>
  );
}

const mono = { fontFamily: "monospace" };

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
    <defs>
      <radialGradient id="pa-glow" cx="50%" cy="40%" r="70%">
        <stop offset="0" stopColor="#1d3a8a" stopOpacity="0.55" />
        <stop offset="1" stopColor="#0b1226" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="240" fill="#0b1226" />
    <rect width="400" height="240" fill="url(#pa-glow)" />
    {children}
  </svg>
);

/** Jendela aplikasi kecil dengan tiga titik di bilah judul. */
const Win = ({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="10" fill="#101a33" stroke="#2b3d6b" />
    <rect x={x} y={y} width={w} height="20" rx="10" fill="#17244a" />
    <rect x={x} y={y + 12} width={w} height="8" fill="#17244a" />
    {["#f87171", "#fbbf24", "#34d399"].map((c, i) => (
      <circle key={c} cx={x + 12 + i * 10} cy={y + 10} r="3" fill={c} />
    ))}
    <text x={x + 46} y={y + 13.5} fill="#93c5fd" fontSize="8.5" style={mono}>
      {title}
    </text>
  </g>
);

const Check = ({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) => (
  <g className="ca-check">
    <circle cx={cx} cy={cy} r={r} fill="#22c55e" />
    <path
      d={`M${cx - r * 0.5} ${cy}l${r * 0.38} ${r * 0.38} ${r * 0.7} -${r * 0.78}`}
      stroke="#fff"
      strokeWidth="2.6"
      fill="none"
      strokeLinecap="round"
    />
  </g>
);

/* Absensi: ponsel memindai wajah, pin lokasi dalam radius kantor, notifikasi masuk. */
function AttendanceArt() {
  return (
    <Svg>
      <g className="ca-float">
        <rect x="56" y="22" width="112" height="198" rx="18" fill="#05080f" stroke="#2b3d6b" />
        <rect x="63" y="29" width="98" height="184" rx="13" fill="#101a33" />
        <rect x="96" y="33" width="32" height="7" rx="3.5" fill="#05080f" />
        <text x="72" y="58" fill="#e2e8f0" fontSize="9" style={mono}>
          Absen Masuk
        </text>
        <ellipse cx="112" cy="112" rx="28" ry="36" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="102" cy="104" r="2.5" fill="#93c5fd" />
        <circle cx="122" cy="104" r="2.5" fill="#93c5fd" />
        <path d="M104 126q8 6 16 0" stroke="#93c5fd" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <rect className="ca-scan" x="80" y="80" width="64" height="2" rx="1" fill="#38bdf8" />
        <rect className="ca-pulse" x="76" y="176" width="72" height="20" rx="10" fill="#2563eb" />
        <text x="93" y="189" fill="#dbeafe" fontSize="8" style={mono}>
          07:58
        </text>
      </g>
      <g>
        <circle cx="290" cy="120" r="54" fill="#0f1d3d" stroke="#22c55e" strokeOpacity="0.5" strokeDasharray="5 5" />
        <circle className="ca-ripple" cx="290" cy="120" r="18" fill="none" stroke="#22c55e" strokeWidth="1.5" />
        <path d="M236 150h108M262 66v108M318 66v108" stroke="#1f3463" strokeWidth="6" />
        <text x="272" y="184" fill="#86efac" fontSize="8" style={mono}>
          kantor (contoh)
        </text>
        <g className="ca-pin">
          <path d="M290 122c-9-10-14-17-14-24a14 14 0 0 1 28 0c0 7-5 14-14 24z" fill="#f43f5e" />
          <circle cx="290" cy="98" r="5" fill="#fff" />
        </g>
      </g>
      <g className="ca-pop">
        <rect x="196" y="18" width="150" height="34" rx="9" fill="#17244a" stroke="#2b3d6b" />
        <rect x="204" y="25" width="20" height="20" rx="6" fill="#2563eb" />
        <rect x="230" y="27" width="70" height="5" rx="2.5" fill="#93c5fd" />
        <rect x="230" y="37" width="100" height="4" rx="2" fill="#33456f" />
      </g>
      <Check cx={160} cy={46} />
    </Svg>
  );
}

/* Kontrak lelang: timeline tahapan lelang dengan progres, estimasi tanggal kontrak, dan pengingat kontrak. */
function ContractArt() {
  const steps = [
    { t: "Dokumentasi", s: "done" },
    { t: "Prakualifikasi", s: "late" },
    { t: "Proses tender", s: "active" },
    { t: "Penetapan pemenang", s: "todo" },
    { t: "Kontrak", s: "todo" },
  ] as const;
  return (
    <Svg>
      <g className="ca-float">
        <Win x={20} y={22} w={238} h={196} title="Timeline Lelang" />
        <text x="34" y="58" fill="#e2e8f0" fontSize="9" style={mono}>
          LNG-001 (contoh)
        </text>
        <text x="190" y="58" fill="#93c5fd" fontSize="8" style={mono}>
          tahap 9/16
        </text>
        <rect x="34" y="65" width="210" height="5" rx="2.5" fill="#1f2d52" />
        <rect className="ca-therm" x="34" y="65" width="150" height="5" rx="2.5" fill="#3b82f6" />
        <path d="M44 90v104" stroke="#1f3463" strokeWidth="2" />
        {steps.map((st, i) => {
          const y = 90 + i * 26;
          const done = st.s === "done" || st.s === "late";
          return (
            <g key={st.t}>
              {st.s === "active" ? (
                <circle className="ca-pulse" cx="44" cy={y} r="7" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
              ) : (
                <circle cx="44" cy={y} r="6" fill={done ? "#22c55e" : "#0b1226"} stroke={done ? "#22c55e" : "#33456f"} strokeWidth="2" />
              )}
              {done && <path d={`M41 ${y}l2.2 2.2 4-4.4`} stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />}
              <text x="60" y={y + 3} fill={st.s === "todo" ? "#64748b" : "#e2e8f0"} fontSize="8.5" style={mono}>
                {st.t}
              </text>
              {st.s === "late" && (
                <g>
                  <rect x="170" y={y - 7} width="74" height="13" rx="6.5" fill="#fbbf24" fillOpacity="0.18" />
                  <text x="177" y={y + 2.5} fill="#fbbf24" fontSize="7" style={mono}>
                    terlambat 1 hr
                  </text>
                </g>
              )}
              {st.s === "active" && (
                <g>
                  <rect x="170" y={y - 7} width="74" height="13" rx="6.5" fill="#3b82f6" fillOpacity="0.2" />
                  <text x="181" y={y + 2.5} fill="#93c5fd" fontSize="7" style={mono}>
                    berjalan
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>
      <g className="ca-book">
        <rect x="274" y="40" width="108" height="64" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <text x="286" y="60" fill="#93c5fd" fontSize="8" style={mono}>
          estimasi kontrak
        </text>
        <text x="286" y="84" fill="#e2e8f0" fontSize="15" fontWeight="bold" style={mono}>
          25 Sep
        </text>
        <text x="286" y="96" fill="#64748b" fontSize="7" style={mono}>
          dari rata-rata tahap
        </text>
      </g>
      <g className="ca-pop">
        <rect x="274" y="118" width="108" height="60" rx="12" fill="#17244a" stroke="#fbbf24" strokeOpacity="0.5" />
        <g className="ca-wave">
          <path d="M290 152v-8a8 8 0 0 1 16 0v8l2 3h-20z" fill="#fbbf24" />
          <circle cx="298" cy="158" r="2.2" fill="#fbbf24" />
        </g>
        <text x="314" y="142" fill="#fde68a" fontSize="7.5" style={mono}>
          kontrak
        </text>
        <text x="314" y="153" fill="#fde68a" fontSize="7.5" style={mono}>
          habis dalam
        </text>
        <text x="314" y="166" fill="#e2e8f0" fontSize="9" fontWeight="bold" style={mono}>
          2 bulan
        </text>
      </g>
      <Check cx={372} cy={196} r={10} />
    </Svg>
  );
}

/* SPD & DPD: formulir surat perjalanan dinas, rute perjalanan, dan stempel persetujuan. */
function TravelArt() {
  return (
    <Svg>
      <g className="ca-float">
        <rect x="34" y="24" width="150" height="192" rx="8" fill="#eef1f7" />
        <text x="52" y="48" fill="#0b1640" fontSize="11" fontWeight="bold" style={mono}>
          SPD
        </text>
        <rect x="52" y="54" width="70" height="3" rx="1.5" fill="#0b1640" fillOpacity="0.3" />
        {[72, 98, 124, 150].map((y, i) => (
          <g key={y}>
            <rect x="52" y={y} width="36" height="4" rx="2" fill="#94a3b8" />
            <rect x="52" y={y + 9} width="114" height="10" rx="3" fill="#fff" stroke="#cbd5e1" />
            <rect
              className="ca-type"
              style={{ animationDelay: `${i * 0.8}s` }}
              x="56"
              y={y + 12}
              width={[80, 60, 96, 50][i]}
              height="4"
              rx="2"
              fill="#2563eb"
            />
          </g>
        ))}
        <g className="ca-check">
          <rect x="102" y="178" width="70" height="26" rx="4" fill="none" stroke="#16a34a" strokeWidth="2" transform="rotate(-8 137 191)" />
          <text x="110" y="195" fill="#16a34a" fontSize="8.5" fontWeight="bold" transform="rotate(-8 137 191)" style={mono}>
            DISETUJUI
          </text>
        </g>
      </g>
      <g>
        <path className="ca-draw" pathLength={100} d="M230 180C260 120 300 170 330 110S360 60 372 54" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="100" />
        <path d="M230 180C260 120 300 170 330 110S360 60 372 54" fill="none" stroke="#60a5fa" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="3 5" />
        <circle cx="230" cy="180" r="7" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
        <text x="214" y="204" fill="#93c5fd" fontSize="8" style={mono}>
          Kota A
        </text>
        <g className="ca-pin">
          <path d="M372 58c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19z" fill="#f43f5e" />
          <circle cx="372" cy="39" r="4" fill="#fff" />
        </g>
        <text x="358" y="76" fill="#fda4af" fontSize="8" style={mono}>
          Kota B
        </text>
      </g>
      <g className="ca-pop">
        <rect x="236" y="30" width="96" height="44" rx="9" fill="#17244a" stroke="#2b3d6b" />
        <text x="246" y="47" fill="#93c5fd" fontSize="8" style={mono}>
          DPD · biaya
        </text>
        <rect x="246" y="55" width="76" height="4" rx="2" fill="#1f2d52" />
        <rect className="ca-therm" x="246" y="55" width="60" height="4" rx="2" fill="#34d399" />
      </g>
    </Svg>
  );
}

/* Media kolektif: tiap departemen mengunggah gambar/file ke satu galeri bersama. */
function MediaArt() {
  const depts = ["Dept A", "Dept B", "Dept C"];
  const colors = ["#60a5fa", "#a78bfa", "#34d399", "#fbbf24", "#f472b6", "#38bdf8"];
  return (
    <Svg>
      {depts.map((d, i) => (
        <g key={d} className="ca-pop" style={{ animationDelay: `${i * 0.5}s` }}>
          <path d={`M24 ${40 + i * 62}h22l6 6h34v38H24z`} fill="#17244a" stroke="#2b3d6b" />
          <text x="32" y={68 + i * 62} fill="#cbd5e1" fontSize="8" style={mono}>
            {d}
          </text>
          <path
            className="ca-flow"
            d={`M92 ${64 + i * 62}C130 ${64 + i * 62} 130 120 170 120`}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
        </g>
      ))}
      <g className="ca-float">
        <Win x={172} y={30} w={206} h={184} title="Galeri Media" />
        {colors.map((c, i) => {
          const x = 184 + (i % 3) * 62;
          const y = 62 + Math.floor(i / 3) * 62;
          return (
            <g key={c}>
              <rect x={x} y={y} width="54" height="52" rx="6" fill="#0b1226" stroke="#2b3d6b" />
              <circle cx={x + 16} cy={y + 16} r="5" fill={c} fillOpacity="0.8" />
              <path d={`M${x + 4} ${y + 46}l14-16 10 10 8-6 14 12z`} fill={c} fillOpacity="0.45" />
            </g>
          );
        })}
        <rect x="184" y="190" width="178" height="6" rx="3" fill="#1f2d52" />
        <rect className="ca-therm" x="184" y="190" width="160" height="6" rx="3" fill="#3b82f6" />
        <rect x="190" y="104" width="42" height="11" rx="5.5" fill="#22c55e" fillOpacity="0.85" />
        <text x="195" y="112" fill="#052e16" fontSize="6.5" style={mono}>
          disetujui
        </text>
        <rect className="ca-pulse" x="314" y="166" width="42" height="11" rx="5.5" fill="#fbbf24" fillOpacity="0.85" />
        <text x="322" y="174" fill="#422006" fontSize="6.5" style={mono}>
          pending
        </text>
      </g>
      <Check cx={296} cy={64} r={9} />
      <g className="ca-pop">
        <path d="M300 30v-14m-6 6 6-6 6 6" stroke="#93c5fd" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

/* Peminjaman ruangan: kalender mingguan dengan slot terpesan dan kartu ruangan tersedia. */
function RoomArt() {
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum"];
  const booked = [
    [0, 0, 2, "#3b82f6"],
    [1, 2, 1, "#a78bfa"],
    [2, 1, 2, "#22c55e"],
    [3, 0, 1, "#fbbf24"],
    [4, 2, 2, "#3b82f6"],
  ] as const;
  return (
    <Svg>
      <g className="ca-float">
        <Win x={22} y={24} w={244} h={192} title="Jadwal Ruangan" />
        {days.map((d, i) => (
          <text key={d} x={58 + i * 42} y="60" fill="#93c5fd" fontSize="8" style={mono}>
            {d}
          </text>
        ))}
        {["08", "10", "13", "15"].map((h, r) => (
          <g key={h}>
            <text x="30" y={86 + r * 34} fill="#64748b" fontSize="7.5" style={mono}>
              {h}
            </text>
            {days.map((d, c) => (
              <rect key={d} x={52 + c * 42} y={72 + r * 34} width="36" height="28" rx="4" fill="#0b1226" />
            ))}
          </g>
        ))}
        {booked.map(([c, r, h, color], i) => (
          <rect
            key={i}
            className="ca-pop"
            style={{ animationDelay: `${i * 0.4}s` }}
            x={52 + c * 42}
            y={72 + r * 34}
            width="36"
            height={h * 34 - 6}
            rx="4"
            fill={color}
            fillOpacity="0.75"
          />
        ))}
      </g>
      <g className="ca-book">
        <rect x="282" y="40" width="98" height="120" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <rect x="294" y="52" width="74" height="44" rx="6" fill="#0b1226" />
        <path d="M300 90h62M306 90V70h50v20M316 70v-6h30v6" stroke="#60a5fa" strokeWidth="1.5" fill="none" />
        <text x="294" y="114" fill="#e2e8f0" fontSize="9" style={mono}>
          Aula
        </text>
        <circle className="ca-pulse" cx="300" cy="134" r="4" fill="#22c55e" />
        <text x="310" y="137" fill="#86efac" fontSize="8" style={mono}>
          tersedia
        </text>
      </g>
      {/* check-in tiga lapis: lokasi, wajah, QR */}
      <g>
        <rect x="282" y="170" width="98" height="48" rx="10" fill="#17244a" stroke="#2b3d6b" />
        <text x="290" y="182" fill="#93c5fd" fontSize="7" style={mono}>
          check-in
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={288 + i * 30} y="188" width="24" height="24" rx="6" fill="#0b1226" stroke="#22c55e" strokeOpacity="0.6" />
        ))}
        <path d="M300 206c-4-4.5-6-7.5-6-10a6 6 0 0 1 12 0c0 2.5-2 5.5-6 10z" fill="#f43f5e" />
        <circle cx="300" cy="196" r="2" fill="#fff" />
        <ellipse cx="330" cy="200" rx="6.5" ry="8" fill="none" stroke="#93c5fd" strokeWidth="1.3" strokeDasharray="2.5 2" />
        <circle cx="327.5" cy="198.5" r="1" fill="#93c5fd" />
        <circle cx="332.5" cy="198.5" r="1" fill="#93c5fd" />
        <path d="M327.5 203q2.5 2 5 0" stroke="#93c5fd" strokeWidth="1" fill="none" strokeLinecap="round" />
        <rect className="ca-wave" x="321" y="200" width="18" height="1.2" fill="#38bdf8" />
        {[
          [354, 192],
          [362, 192],
          [354, 200],
          [366, 204],
          [358, 206],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="5" height="5" fill="#e2e8f0" />
        ))}
      </g>
      <Check cx={374} cy={170} r={9} />
    </Svg>
  );
}

/* TLHT: papan temuan audit → tindak lanjut → selesai, kartu berpindah kolom. */
function AuditArt() {
  const cols = [
    { t: "Temuan", c: "#f87171", n: 3 },
    { t: "Tindak lanjut", c: "#fbbf24", n: 2 },
    { t: "Selesai", c: "#22c55e", n: 2 },
  ];
  return (
    <Svg>
      <g className="ca-float">
        <Win x={20} y={22} w={300} h={196} title="Tindak Lanjut Temuan" />
        {cols.map((col, i) => {
          const x = 32 + i * 96;
          return (
            <g key={col.t}>
              <rect x={x} y="52" width="88" height="156" rx="8" fill="#0b1226" />
              <circle cx={x + 10} cy="64" r="3" fill={col.c} />
              <text x={x + 18} y="67" fill="#cbd5e1" fontSize="7.5" style={mono}>
                {col.t}
              </text>
              {Array.from({ length: col.n }, (_, k) => (
                <g key={k}>
                  <rect x={x + 6} y={76 + k * 40} width="76" height="32" rx="5" fill="#17244a" stroke="#2b3d6b" />
                  <rect x={x + 12} y={84 + k * 40} width="40" height="4" rx="2" fill={col.c} fillOpacity="0.8" />
                  <rect x={x + 12} y={93 + k * 40} width="58" height="3.5" rx="1.75" fill="#33456f" />
                </g>
              ))}
            </g>
          );
        })}
      </g>
      <g className="pa-move">
        <rect x="134" y="156" width="76" height="32" rx="5" fill="#1e3a8a" stroke="#60a5fa" />
        <rect x="140" y="164" width="40" height="4" rx="2" fill="#fbbf24" />
        <rect x="140" y="173" width="58" height="3.5" rx="1.75" fill="#93c5fd" />
      </g>
      <g className="ca-book">
        <circle cx="352" cy="96" r="24" fill="none" stroke="#93c5fd" strokeWidth="5" />
        <circle cx="352" cy="96" r="18" fill="#60a5fa" fillOpacity="0.12" />
        <path d="M369 113l18 18" stroke="#93c5fd" strokeWidth="7" strokeLinecap="round" />
        <path d="M343 96l6 6 11-12" stroke="#22c55e" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

/* Website template: modul siap pakai — RBAC, 2FA, backup, enkripsi upload. */
function TemplateArt() {
  return (
    <Svg>
      <g className="ca-float">
        <Win x={110} y={34} w={180} h={172} title="starter-kit" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="124" y={66 + i * 32} width="152" height="24" rx="6" fill="#0b1226" stroke="#1f2d52" />
        ))}
        {["auth + 2FA", "roles", "backup", "encrypt"].map((t, i) => (
          <g key={t}>
            <circle className="ca-led" style={{ animationDelay: `${i * 0.25}s` }} cx="136" cy={78 + i * 32} r="3.5" fill="#22c55e" />
            <text x="146" y={81 + i * 32} fill="#cbd5e1" fontSize="8.5" style={mono}>
              {t}
            </text>
          </g>
        ))}
      </g>
      {/* RBAC */}
      <g className="ca-book">
        <rect x="18" y="36" width="78" height="76" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <path d="M57 50l18 7v12c0 12-8 18-18 22-10-4-18-10-18-22V57z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M50 70l5 5 9-10" stroke="#93c5fd" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      {/* 2FA */}
      <g className="ca-pop">
        <rect x="18" y="128" width="78" height="76" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <text x="30" y="150" fill="#93c5fd" fontSize="8" style={mono}>
          kode 2FA
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} className="ca-blink" style={{ animationDelay: `${i * 0.2}s` }} x={30 + i * 19} y="162" width="14" height="22" rx="3" fill="#0b1226" stroke="#3b82f6" />
        ))}
      </g>
      {/* Backup */}
      <g className="ca-book">
        <rect x="304" y="36" width="78" height="76" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <ellipse cx="343" cy="56" rx="18" ry="6" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M325 56v28c0 3.3 8 6 18 6s18-2.7 18-6V56M325 70c0 3.3 8 6 18 6s18-2.7 18-6" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
        <g className="ca-spin">
          <path d="M366 86a10 10 0 1 1-4-8" stroke="#34d399" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* Enkripsi */}
      <g className="ca-pop">
        <rect x="304" y="128" width="78" height="76" rx="12" fill="#17244a" stroke="#2b3d6b" />
        <rect x="329" y="160" width="28" height="24" rx="4" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M335 160v-7a8 8 0 0 1 16 0v7" stroke="#60a5fa" strokeWidth="1.5" fill="none" />
        <circle className="ca-pulse" cx="343" cy="172" r="3" fill="#93c5fd" />
      </g>
      <path className="ca-flow" d="M96 74h14M96 166h14M290 74h14M290 166h14" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" />
    </Svg>
  );
}

const ARTS: Record<ArtKey, () => ReactNode> = {
  attendance: AttendanceArt,
  contract: ContractArt,
  travel: TravelArt,
  media: MediaArt,
  room: RoomArt,
  audit: AuditArt,
  template: TemplateArt,
};
