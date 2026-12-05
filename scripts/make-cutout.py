# Membuat foto tanpa latar untuk kartu ID 3D dari foto berlatar polos terang.
# Pemakaian: python3 scripts/make-cutout.py public/images/fikri.jpg public/images/fikri-cutout.png pratinjau.png [x1,y1,x2,y2 ...]
# Argumen tambahan opsional adalah "segel": garis (koordinat piksel foto asli) yang tidak boleh dilewati
# latar. Pakai bila latar "bocor" ke kemeja putih lewat celah sempit, mis. di antara leher dan kerah jas.
# Foto kedua: python3 scripts/make-cutout.py public/images/fikri-hover.jpg public/images/fikri-hover-cutout.png pratinjau.png 512,644,552,640
#
# Cara kerja:
# 1. Warna latar ditaksir dari piksel tepi foto (median).
# 2. Latar = piksel yang warnanya dekat dengan latar DAN tersambung ke tepi foto (flood fill),
#    sehingga kemeja putih yang dikelilingi jas tidak ikut terhapus.
# 3. Di pita tipis sepanjang batas, alpha dibuat lembut menurut jarak warna ke latar,
#    lalu warna tepi "dibersihkan" dari pantulan latar putih agar tidak ada garis putih.
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

src, dst, prev_path = sys.argv[1:4]
seals = [tuple(int(v) for v in arg.split(",")) for arg in sys.argv[4:]]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float64)
H, W, _ = a.shape
border = np.concatenate([a[0], a[:, 0], a[:, -1]])
bg = np.median(border, axis=0)
d = np.sqrt(((a - bg) ** 2).sum(2))

NEAR = 28  # jarak warna maksimum yang masih dianggap latar untuk flood fill
light = d < NEAR
for x1, y1, x2, y2 in seals:
    n = max(abs(x2 - x1), abs(y2 - y1)) + 1
    for t in np.linspace(0, 1, n * 2):
        x = int(round(x1 + (x2 - x1) * t)); y = int(round(y1 + (y2 - y1) * t))
        light[max(0, y - 1):y + 2, max(0, x - 1):x + 2] = False
seen = np.zeros((H, W), bool)
q = deque()
for x in range(W):
    if light[0, x]:
        seen[0, x] = True; q.append((0, x))
for y in range(H):
    for x in (0, W - 1):
        if light[y, x] and not seen[y, x]:
            seen[y, x] = True; q.append((y, x))
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and light[ny, nx]:
            seen[ny, nx] = True; q.append((ny, nx))

# Bercak kecil latar yang terkurung (mis. di sela rambut) ikut dihapus bila sangat dekat warnanya.
bgmask = Image.fromarray((seen * 255).astype(np.uint8))
# Pita batas: beberapa piksel di kedua sisi garis latar/orang.
BAND = 3
grow = bgmask.filter(ImageFilter.MaxFilter(2 * BAND + 1))
shrink = bgmask.filter(ImageFilter.MinFilter(2 * BAND + 1))
band = (np.asarray(grow) > 0) & (np.asarray(shrink) == 0)

# Alpha lembut: 0 bila warnanya sama dengan latar, 1 bila jaraknya >= T1.
T0, T1 = 12.0, 70.0
soft = np.clip((d - T0) / (T1 - T0), 0, 1)
alpha = np.where(seen, 0.0, 1.0)
alpha[band] = soft[band]
# Haluskan sedikit hanya di pita supaya tidak bergerigi.
blur = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))) / 255.0
alpha = np.where(band, np.minimum(alpha, blur) * 0.5 + blur * 0.5, alpha)
# Kikis tepi 1px agar sisa cahaya latar di kontur hilang.
alpha_img = Image.fromarray((alpha * 255).astype(np.uint8))
alpha = np.minimum(alpha, np.asarray(alpha_img.filter(ImageFilter.MinFilter(3))) / 255.0 * 0.6 + alpha * 0.4)

# Bersihkan warna tepi: F = (C - (1 - a) * bg) / a, lalu tarik ke warna isi tetangga.
safe = np.maximum(alpha, 0.15)[..., None]
fg = np.clip((a - (1 - safe) * bg) / safe, 0, 255)
rgb = np.where(band[..., None], fg, a)

out = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA')
out = out.resize((600, 956), Image.LANCZOS)
out.save(dst, optimize=True)
p = Image.new('RGBA', out.size, (13, 15, 23, 255)); p.alpha_composite(out)
p.convert('RGB').crop((150, 330, 450, 600)).resize((600, 540)).save(prev_path)
