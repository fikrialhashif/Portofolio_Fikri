import type { ReactNode } from "react";
import { SCREEN_ICONS, screenFor } from "../featured/PhoneScreens";
import {
  ArchiveIcon,
  BellIcon,
  CalendarIcon,
  ClockIcon,
  DashboardIcon,
  DatabaseIcon,
  FileIcon,
  KeyIcon,
  LayersIcon,
  LockIcon,
  ShieldIcon,
} from "../icons";

type Icon = (p: { className?: string }) => ReactNode;

/** Ikon untuk satu baris fitur, ditebak dari kata kuncinya. */
export function featureIcon(feature: string): Icon {
  const f = feature.toLowerCase();
  if (/rbac|role|hak akses/.test(f)) return ShieldIcon;
  if (/2fa|autentikasi|login/.test(f)) return KeyIcon;
  if (/backup/.test(f)) return DatabaseIcon;
  if (/enkripsi|encrypt/.test(f)) return LockIcon;
  if (/pengingat|notifikasi/.test(f)) return BellIcon;
  if (/terlambat/.test(f)) return ClockIcon;
  if (/tahapan|timeline/.test(f)) return LayersIcon;
  if (/estimasi|kalender|tanggal/.test(f)) return CalendarIcon;
  if (/unggah|upload|dokumen/.test(f)) return FileIcon;
  if (/arsip/.test(f)) return ArchiveIcon;
  if (/dashboard/.test(f)) return DashboardIcon;
  return SCREEN_ICONS[screenFor(feature)];
}
