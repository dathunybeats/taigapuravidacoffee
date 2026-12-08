#!/usr/bin/env python3
"""Make responsive WebP copies of the site photos into public/r/.
Originals in public/ are never touched. Re-run after adding a photo:
  python3 scripts/optimize-images.py
Output name: public/r/<name>-<width>.webp (widths below, never larger than the original).
Photos only (photo-*, img-*). Pages point at these through srcSet in the page files.
"""
import glob, os, re
from PIL import Image

WIDTHS = [360, 480, 640, 800, 1000, 1200]  # 1200 is the cap, enough for a 600px column at 2x
QUALITY = 72
root = os.path.join(os.path.dirname(__file__), "..", "public")
out = os.path.join(root, "r")
os.makedirs(out, exist_ok=True)
# only photos that a page in app/ actually uses
used = set()
for t in glob.glob(os.path.join(root, "..", "app", "**", "*.tsx"), recursive=True):
    used |= set(re.findall(r'(?<!r)/((?:photo|img)-[a-z0-9-]+\.(?:jpg|webp|png))', open(t, encoding="utf8").read()))
for f in sorted(os.path.join(root, u) for u in used):
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert("RGB")
    ow, oh = im.size
    ws = [w for w in WIDTHS if w < ow] + ([ow] if ow <= WIDTHS[-1] else [])
    for w in ws:
        h = round(oh * w / ow)
        r = im if w == ow else im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(out, f"{name}-{w}.webp"), "WEBP", quality=QUALITY, method=6)
    print(name, ow, "x", oh, "->", ws)

# Logos: small lossless WebP copies (transparent) for the nav, footer and watermarks.
for name, ws in {"logo-horizontal": [400], "logo-mark-black": [480], "logo-mark-amber": [480, 800]}.items():
    im = Image.open(os.path.join(root, name + ".png")).convert("RGBA")
    ow, oh = im.size
    for w in ws:
        im.resize((w, round(oh * w / ow)), Image.LANCZOS).save(os.path.join(out, f"{name}-{w}.webp"), "WEBP", lossless=True, method=6)
    print(name, ow, "x", oh, "->", ws)

# Drink icons: near-lossless WebP at the same 256 px size (about a quarter of the PNG weight).
for f in sorted(glob.glob(os.path.join(root, "icon-*.png"))):
    name = os.path.splitext(os.path.basename(f))[0]
    Image.open(f).convert("RGBA").save(os.path.join(out, name + ".webp"), "WEBP", quality=90, alpha_quality=100, method=6)
    print(name, "-> webp")
