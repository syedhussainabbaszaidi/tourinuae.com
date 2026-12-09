#!/usr/bin/env python3
"""Run after adding tour photos to assets/img/ (name them like evening-desert-safari.jpg).
Creates <name>.webp (max 1600px) and <name>-800.webp for responsive srcset. Needs: pip install pillow. Then run build.py."""
import os, glob
from PIL import Image
SKIP = ("logo", "icon", "favicon", "og-image", "apple-touch")
for p in glob.glob("assets/img/*"):
    stem, ext = os.path.splitext(os.path.basename(p))
    if ext.lower() not in (".jpg", ".jpeg", ".png", ".webp") or stem.startswith(SKIP) or stem.endswith("-800"): continue
    im = Image.open(p).convert("RGB")
    for w, name in ((1600, stem), (800, stem + "-800")):
        c = im.copy(); c.thumbnail((w, w * 3 // 4 + 400)); c.save(f"assets/img/{name}.webp", quality=80, method=6)
    if ext.lower() != ".webp": os.remove(p)
    print("optimized", stem)
