import type { ReactNode } from "react";
import { BellIcon, CalendarIcon, CheckIcon, ClockIcon, MapPinIcon, ScanFaceIcon, WifiIcon, WifiOffIcon } from "../icons";

/**
 * Layar ilustrasi di mockup HP proyek unggulan. Semua data dummy: tanpa wajah asli, nama karyawan,
 * lokasi nyata, atau logo perusahaan. Animasi CSS `fx-*` (globals.css) memakai fill-mode both dan
 * keadaan dasar = keadaan akhir, jadi dengan reduced motion layar tetap lengkap dan masuk akal.
 */
export type ScreenKey = "face" | "gps" | "notif" | "offline" | "leave" | "generic";

/** Pilih layar dari teks fitur. */
export function screenFor(feature: string): ScreenKey {
  const f = feature.toLowerCase();
  if (f.includes("wajah")) return "face";
  if (f.includes("gps") || f.includes("lokasi")) return "gps";
  if (f.includes("notif")) return "notif";
  if (f.includes("offline")) return "offline";
  if (f.includes("cuti")) return "leave";
  return "generic";
}

export const SCREEN_ICONS: Record<ScreenKey, (p: { className?: string }) => ReactNode> = {
  face: ScanFaceIcon,
  gps: MapPinIcon,
  notif: BellIcon,
  offline: WifiOffIcon,
  leave: CalendarIcon,
  generic: CheckIcon,
};

/** Dua keadaan bertumpuk: `a` tampil di awal siklus, `b` di akhir (dan saat tanpa animasi). */
function Swap({ a, b, loop = "4s", delay = "0s" }: { a: ReactNode; b: ReactNode; loop?: string; delay?: string }) {
  const style = { "--loop": loop, animationDelay: delay } as React.CSSProperties;
  return (
    <span className="grid">
      <span className="fx-first [grid-area:1/1]" style={style}>
        {a}
      </span>
      <span className="fx-second [grid-area:1/1]" style={style}>
        {b}
      </span>
    </span>
  );
}

function Header({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="px-5 pt-2">
      <p className="font-display text-lg font-bold text-white">{title}</p>
      {sub && <p className="text-[11px] text-slate-400">{sub}</p>}
    </div>
  );
}

function FaceScreen() {
  // Titik landmark wajah generik (wireframe), bukan wajah orang.
  const pts = [
    [50, 18], [30, 26], [70, 26], [22, 46], [78, 46], [36, 44], [64, 44], [50, 56],
    [26, 66], [74, 66], [40, 72], [60, 72], [50, 76], [32, 84], [68, 84], [50, 94],
  ];
  const lines = [
    [0, 1], [0, 2], [1, 3], [2, 4], [1, 5], [2, 6], [5, 7], [6, 7], [3, 8], [4, 9], [5, 10], [6, 11],
    [7, 10], [7, 11], [10, 12], [11, 12], [8, 13], [9, 14], [10, 13], [11, 14], [13, 15], [14, 15], [12, 15], [3, 5], [4, 6],
  ];
  return (
    <div className="flex h-full flex-col">
      <Header title="Absen Masuk" sub="Arahkan wajah ke kamera" />
      <div className="relative mx-auto mt-4 aspect-[4/5] w-[78%] overflow-hidden rounded-3xl bg-gradient-to-b from-[#16213f] to-[#0b1226]">
        {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-b-2 border-l-2", "right-3 bottom-3 border-b-2 border-r-2"].map((c) => (
          <span key={c} className={`absolute h-6 w-6 rounded-sm border-cyan-300 ${c}`} />
        ))}
        <svg viewBox="0 0 100 110" className="absolute inset-[14%] h-[72%] w-[72%]" aria-hidden>
          <ellipse cx="50" cy="56" rx="38" ry="48" fill="none" stroke="#67e8f9" strokeOpacity="0.5" strokeDasharray="3 4" />
          {lines.map(([a, b], i) => (
            <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="0.8" />
          ))}
          {pts.map(([x, y], i) => (
            <circle key={i} className="fx-dot" style={{ animationDelay: `${(i % 5) * 0.15}s` }} cx={x} cy={y} r="1.8" fill="#a5f3fc" />
          ))}
        </svg>
        <span className="fx-scan absolute inset-x-4 top-[12%] h-0.5 rounded bg-cyan-300 shadow-[0_0_14px_#22d3ee]" />
      </div>
      <div className="mt-5 flex justify-center text-xs font-semibold">
        <Swap
          a={<span className="rounded-full bg-cyan-500/15 px-3 py-1.5 text-cyan-300">Memindai wajah…</span>}
          b={
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1.5 text-emerald-300">
              <CheckIcon className="h-3.5 w-3.5" /> Wajah cocok · 07:58
            </span>
          }
        />
      </div>
      <div className="mt-auto px-5 pb-6">
        <div className="rounded-2xl bg-blue-600 py-3 text-center text-sm font-semibold text-white">Absen sekarang</div>
      </div>
    </div>
  );
}

function GpsScreen() {
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 240 420" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="240" height="420" fill="#0f1a33" />
        <path d="M-10 300C60 280 120 330 250 290" stroke="#1e40af" strokeWidth="16" fill="none" opacity="0.6" />
        <rect x="150" y="60" width="70" height="60" rx="8" fill="#14532d" opacity="0.6" />
        {[70, 150, 230].map((y) => (
          <path key={y} d={`M0 ${y}H240`} stroke="#22305a" strokeWidth="9" />
        ))}
        {[60, 140, 200].map((x) => (
          <path key={x} d={`M${x} 0V420`} stroke="#22305a" strokeWidth="9" />
        ))}
        {[
          [14, 84, 36, 54],
          [80, 84, 50, 54],
          [80, 164, 50, 54],
          [154, 164, 38, 54],
          [14, 244, 36, 40],
          [154, 244, 38, 40],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#18254a" />
        ))}
        <circle className="fx-geo" cx="120" cy="190" r="62" fill="#22c55e" fillOpacity="0.14" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 5" />
        <circle className="fx-ring" cx="120" cy="190" r="62" fill="none" stroke="#86efac" strokeWidth="1.5" />
        <rect x="96" y="181" width="48" height="18" rx="9" fill="#052e16" />
        <text x="120" y="194" textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">
          Kantor
        </text>
      </svg>
      <div className="relative">
        <Header title="Validasi Lokasi" sub="GPS aktif" />
      </div>
      <span className="fx-walkin absolute left-1/2 top-[38%] text-rose-500 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden>
          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="currentColor" />
          <circle cx="12" cy="9" r="2.6" fill="#fff" />
        </svg>
      </span>
      <div className="absolute inset-x-3 bottom-4 rounded-2xl border border-white/10 bg-[#0b1226]/95 p-4 backdrop-blur">
        <Swap
          loop="4.4s"
          a={
            <span className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <MapPinIcon className="h-4 w-4" /> Di luar area kantor
            </span>
          }
          b={
            <span className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <CheckIcon className="h-4 w-4" /> Lokasi terverifikasi
            </span>
          }
        />
        <p className="mt-1 font-mono text-[10px] text-slate-400">radius kantor: 100 m (contoh)</p>
      </div>
    </div>
  );
}

function NotifScreen() {
  const notes = [
    ["Absen masuk berhasil dicatat", "07:58"],
    ["Pengajuan cuti disetujui", "10:12"],
    ["Pengingat: jangan lupa absen pulang", "16:55"],
  ];
  return (
    <div className="flex h-full flex-col bg-[radial-gradient(120%_70%_at_50%_0%,#1e3a8a_0%,#0b1226_60%)]">
      <div className="pt-8 text-center">
        <p className="font-display text-5xl font-bold text-white">08:00</p>
        <p className="mt-1 text-xs text-slate-300">Senin</p>
      </div>
      <div className="mt-8 space-y-2.5 px-3">
        {notes.map(([t, time], i) => (
          <div
            key={t}
            className="fx-drop flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur"
            style={{ animationDelay: `${0.3 + i * 0.7}s` }}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-blue-600 text-white ${i === 0 ? "fx-wiggle" : ""}`}>
              <BellIcon className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[10px] text-slate-300">
                <span>ABSENSI</span>
                <span>{time}</span>
              </span>
              <span className="block text-xs font-medium leading-snug text-white">{t}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OfflineScreen() {
  const queue = [
    ["Masuk", "07:58"],
    ["Istirahat", "12:01"],
    ["Kembali", "13:00"],
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="mx-3 mt-1">
        <Swap
          loop="6s"
          a={
            <span className="flex items-center gap-2 rounded-xl bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-300">
              <WifiOffIcon className="h-4 w-4" /> Mode offline · data disimpan di HP
            </span>
          }
          b={
            <span className="flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300">
              <WifiIcon className="h-4 w-4" /> Online · data tersinkron
            </span>
          }
        />
      </div>
      <Header title="Antrean Absen" sub="Dikirim otomatis saat online" />
      <ul className="mt-3 space-y-2 px-3">
        {queue.map(([label, time], i) => (
          <li key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-white">{label}</span>
              <span className="font-mono text-[10px] text-slate-400">{time}</span>
            </span>
            <Swap
              loop="6s"
              delay={`${i * 0.25}s`}
              a={
                <span className="flex items-center gap-1 text-[11px] text-amber-300">
                  <ClockIcon className="h-3.5 w-3.5" /> Tertunda
                </span>
              }
              b={
                <span className="flex items-center gap-1 text-[11px] text-emerald-300">
                  <CheckIcon className="h-3.5 w-3.5" /> Terkirim
                </span>
              }
            />
          </li>
        ))}
      </ul>
      <div className="mx-3 mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="fx-sync h-full rounded-full bg-emerald-400" style={{ "--loop": "6s" } as React.CSSProperties} />
      </div>
    </div>
  );
}

function LeaveScreen() {
  const days = ["S", "S", "R", "K", "J", "S", "M"];
  return (
    <div className="flex h-full flex-col">
      <Header title="Pengajuan Cuti" />
      <div className="mt-3 space-y-3 px-4 text-xs">
        <label className="block">
          <span className="text-slate-400">Jenis cuti</span>
          <span className="mt-1 flex justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-white">
            Tahunan <span aria-hidden>▾</span>
          </span>
        </label>
        <div>
          <span className="text-slate-400">Tanggal</span>
          <div className="mt-1 grid grid-cols-7 gap-1 rounded-xl border border-white/10 bg-white/5 p-2 text-center">
            {days.map((d, i) => (
              <span key={i} className="text-[9px] text-slate-500">
                {d}
              </span>
            ))}
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                className={`fx-pick rounded-md py-1 text-[10px] ${i >= 8 && i <= 10 ? "bg-blue-600 text-white" : "text-slate-300"}`}
                style={i >= 8 && i <= 10 ? { animationDelay: `${0.4 + (i - 8) * 0.2}s` } : { animation: "none" }}
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="text-slate-400">Alasan</span>
          <span className="mt-1 block overflow-hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-white">
            <span className="fx-typing inline-block overflow-hidden whitespace-nowrap align-bottom">Acara keluarga</span>
          </span>
        </label>
      </div>
      <div className="mt-auto space-y-3 px-4 pb-6">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Status</span>
          <Swap
            loop="5s"
            a={<span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">Menunggu</span>}
            b={<span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">Disetujui ✓</span>}
          />
        </div>
        <div className="fx-press rounded-2xl bg-blue-600 py-3 text-center text-sm font-semibold text-white">Kirim pengajuan</div>
      </div>
    </div>
  );
}

function GenericScreen({ label }: { label: string }) {
  return (
    <div className="grid h-full place-items-center px-6 text-center">
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  );
}

export function PhoneScreen({ screen, label }: { screen: ScreenKey; label: string }) {
  switch (screen) {
    case "face":
      return <FaceScreen />;
    case "gps":
      return <GpsScreen />;
    case "notif":
      return <NotifScreen />;
    case "offline":
      return <OfflineScreen />;
    case "leave":
      return <LeaveScreen />;
    default:
      return <GenericScreen label={label} />;
  }
}
