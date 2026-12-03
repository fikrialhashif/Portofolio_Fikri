#!/usr/bin/env bash
# Memastikan CV publik sudah diredaksi: alamat rumah hilang, sisanya utuh.
set -euo pipefail
F="${1:-public/cv/CV-Fikri-Al-Hashif.pdf}"
[ -f "$F" ] || { echo "FAIL: $F tidak ada"; exit 1; }
T=$(pdftotext "$F" -)
fail=0
[ "$(grep -c "Palembang" <<<"$T" || true)" -eq 0 ] || { echo "FAIL: alamat jalan masih ada"; fail=1; }
[ "$(grep -c "Kulim" <<<"$T" || true)" -eq 0 ] || { echo "FAIL: nama kelurahan masih ada"; fail=1; }
grep -q "Pekanbaru, Riau" <<<"$T" || { echo "FAIL: 'Pekanbaru, Riau' hilang"; fail=1; }
grep -q "0214" <<<"$T" || { echo "FAIL: nomor HP hilang"; fail=1; }
[ "$(pdfinfo "$F" | awk '/^Pages:/{print $2}')" = "2" ] || { echo "FAIL: jumlah halaman bukan 2"; fail=1; }
[ $fail -eq 0 ] && echo "PASS: CV teredaksi dengan benar"
exit $fail
