import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { featureIcon } from "../project/featureIcon";
import { ArchiveIcon, BellIcon, CheckIcon, ClockIcon, FileIcon, ScanFaceIcon } from "../icons";

describe("featureIcon", () => {
  it("picks an icon from the feature's keywords", () => {
    expect(featureIcon("Absen dengan pengenalan wajah (OpenCV)")).toBe(ScanFaceIcon);
    expect(featureIcon("Pengingat kontrak hampir habis")).toBe(BellIcon);
    expect(featureIcon("Penanda tahap terlambat")).toBe(ClockIcon);
    expect(featureIcon("Unggah dan unduh dokumen per tahap")).toBe(FileIcon);
    expect(featureIcon("Arsip lelang yang dihapus")).toBe(ArchiveIcon);
  });
  it("gives every feature of the filled-in projects a non-default icon", () => {
    for (const slug of ["absensi-karyawan-mobile", "monitoring-kontrak-lelang", "spd-dpd", "pengumpulan-media-kolektif", "peminjaman-ruangan", "tlht", "website-template"])
      for (const f of getProject(slug)!.features!) expect(featureIcon(f)).not.toBe(CheckIcon);
  });
});
