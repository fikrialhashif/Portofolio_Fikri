"""Redaksi alamat rumah dari CV sebelum dipublikasikan.

Pemakaian: python3 scripts/redact-cv.py <cv-asli.pdf> public/cv/CV-Fikri-Al-Hashif.pdf
Teks alamat dihapus permanen (bukan hanya ditutup kotak) dan diganti "Pekanbaru, Riau".
"""
import sys

import pymupdf as fitz

ADDRESS = "Jl. Palembang 1, Kulim, Tenayan Raya, Pekanbaru, Riau"
REPLACEMENT = "Pekanbaru, Riau"


def main(src: str, dst: str) -> None:
    doc = fitz.open(src)
    page = doc[0]
    rects = page.search_for(ADDRESS)
    if not rects:
        sys.exit("Alamat tidak ditemukan di halaman 1; periksa teks ADDRESS.")
    for r in rects:
        # Ambil ukuran huruf asli agar teks pengganti tampak serasi.
        size = 10
        for b in page.get_text("dict", clip=r)["blocks"]:
            for line in b.get("lines", []):
                for span in line["spans"]:
                    size = span["size"]
        page.add_redact_annot(r, fill=(1, 1, 1))
        page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
        page.insert_text((r.x0, r.y1 - size * 0.22), REPLACEMENT, fontsize=size, fontname="helv", color=(0, 0, 0))
    doc.save(dst, garbage=4, deflate=True)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
