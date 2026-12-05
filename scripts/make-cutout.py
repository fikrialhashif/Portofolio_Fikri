# Membuat foto tanpa latar untuk kartu ID 3D dari foto berlatar polos terang.
# Pemakaian: python3 scripts/make-cutout.py public/images/fikri.jpg public/images/fikri-cutout.png pratinjau.png
# Area kemeja (kotak "keep") disesuaikan dengan pose di fikri.jpg; ubah bila fotonya diganti.
import sys
import numpy as np
from collections import deque
from PIL import Image, ImageFilter
src, dst, prev_path = sys.argv[1:4]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.int32)
H, W, _ = a.shape
mx = a.max(axis=2); mn = a.min(axis=2)
light = (mn > 175) & ((mx - mn) < 40)
yy, xx = np.mgrid[0:H, 0:W]
keep = ((yy > 0.515 * H) & (xx > 0.33 * W) & (xx < 0.70 * W)) | ((yy > 0.56 * H) & (xx > 0.27 * W) & (xx < 0.73 * W)) | ((yy > 0.48 * H) & (xx > 0.385 * W) & (xx < 0.625 * W))
light &= ~keep
seen = np.zeros((H, W), bool)
q = deque()
for x in range(W):
    if light[0, x]: q.append((0, x)); seen[0, x] = True
for y in range(H):
    for x in (0, W - 1):
        if light[y, x] and not seen[y, x]: q.append((y, x)); seen[y, x] = True
while q:
    y, x = q.popleft()
    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and light[ny, nx]:
            seen[ny, nx] = True; q.append((ny, nx))
alpha = Image.fromarray(np.where(seen, 0, 255).astype(np.uint8))
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
out = im.convert('RGBA'); out.putalpha(alpha)
out = out.resize((600, 956), Image.LANCZOS)
out.save(dst, optimize=True)
p = Image.new('RGBA', out.size, (37, 99, 235, 255)); p.alpha_composite(out)
p.convert('RGB').crop((100, 350, 500, 650)).save(prev_path)
