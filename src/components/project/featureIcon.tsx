import type { ReactNode } from "react";
import { SCREEN_ICONS, screenFor } from "../featured/PhoneScreens";
import {
  ArchiveIcon,
  BellIcon,
  CalendarIcon,
  ClockIcon,
  DashboardIcon,
  DatabaseIcon,
  EyeIcon,
  FileIcon,
  KeyIcon,
  PrinterIcon,
  RefreshIcon,
  RocketIcon,
  UsersIcon,
  WrenchIcon,
  LayersIcon,
  LockIcon,
  MapPinIcon,
  QrIcon,
  ScanFaceIcon,
  ShieldIcon,
} from "../icons";

type Icon = (p: { className?: string }) => ReactNode;

/** Ikon untuk satu baris fitur, ditebak dari kata kuncinya. */
export function featureIcon(feature: string): Icon {
  const f = feature.toLowerCase();
  if (/rbac|role|hak akses/.test(f)) return ShieldIcon;
  if (/design system|\btema\b/.test(f)) return LayersIcon;
  if (/login aman/.test(f)) return KeyIcon;
  if (/editor \.env/.test(f)) return RefreshIcon;
  if (/maintenance/.test(f)) return WrenchIcon;
  if (/activity log/.test(f)) return ClockIcon;
  if (/sesi aktif/.test(f)) return UsersIcon;
  if (/urutan menu/.test(f)) return DashboardIcon;
  if (/go-live|checklist/.test(f)) return RocketIcon;
  if (/^web admin/.test(f)) return DashboardIcon;
  if (/^beranda/.test(f)) return DashboardIcon;
  if (/hp utama/.test(f)) return ShieldIcon;
  if (/sidik jari/.test(f)) return KeyIcon;
  if (/^koreksi/.test(f)) return RefreshIcon;
  if (/2fa|autentikasi|login/.test(f)) return KeyIcon;
  if (/backup/.test(f)) return DatabaseIcon;
  if (/enkripsi|encrypt/.test(f)) return LockIcon;
  if (/^laporan/.test(f)) return FileIcon;
  if (/pengingat|notifikasi|peringatan/.test(f)) return BellIcon;
  if (/terlambat/.test(f)) return ClockIcon;
  if (/tahapan|timeline/.test(f)) return LayersIcon;
  if (/estimasi|kalender|tanggal/.test(f)) return CalendarIcon;
  if (/captcha/.test(f)) return KeyIcon;
  if (/izin akses|tujuh peran/.test(f)) return ShieldIcon;
  if (/bertingkat/.test(f)) return LayersIcon;
  if (/bobot|progres/.test(f)) return ClockIcon;
  if (/inbox/.test(f)) return BellIcon;
  if (/audit trail/.test(f)) return ArchiveIcon;
  if (/check-in tiga lapis/.test(f)) return ScanFaceIcon;
  if (/qr/.test(f)) return QrIcon;
  if (/peta lokasi/.test(f)) return MapPinIcon;
  if (/waitlist|berulang/.test(f)) return RefreshIcon;
  if (/penalti/.test(f)) return BellIcon;
  if (/panel admin/.test(f)) return DashboardIcon;
  if (/bentrok/.test(f)) return CalendarIcon;
  if (/log aktivitas/.test(f)) return ClockIcon;
  if (/delegasi|isolasi|lintas departemen|manajemen user/.test(f)) return UsersIcon;
  if (/tempat sampah/.test(f)) return ArchiveIcon;
  if (/peninjauan|review/.test(f)) return EyeIcon;
  if (/unggah|upload|dokumen/.test(f)) return FileIcon;
  if (/pdf|cetak/.test(f)) return PrinterIcon;
  if (/berjenjang|persetujuan/.test(f)) return LayersIcon;
  if (/revisi/.test(f)) return RefreshIcon;
  if (/arsip/.test(f)) return ArchiveIcon;
  if (/dashboard/.test(f)) return DashboardIcon;
  return SCREEN_ICONS[screenFor(feature)];
}
