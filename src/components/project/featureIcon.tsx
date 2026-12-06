import type { ReactNode } from "react";
import { SCREEN_ICONS, screenFor } from "../featured/PhoneScreens";
import { DatabaseIcon, KeyIcon, LockIcon, ShieldIcon } from "../icons";

type Icon = (p: { className?: string }) => ReactNode;

/** Ikon untuk satu baris fitur, ditebak dari kata kuncinya. */
export function featureIcon(feature: string): Icon {
  const f = feature.toLowerCase();
  if (/rbac|role|hak akses/.test(f)) return ShieldIcon;
  if (/2fa|autentikasi|login/.test(f)) return KeyIcon;
  if (/backup/.test(f)) return DatabaseIcon;
  if (/enkripsi|encrypt/.test(f)) return LockIcon;
  return SCREEN_ICONS[screenFor(feature)];
}
