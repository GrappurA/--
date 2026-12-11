"""Generate the app icons (original «ЗТ» monogram, fictional brand) into public/icons/.

Run from the repo root:  python scripts/make-icons.py
Needs Pillow and a font with Cyrillic (Segoe UI Bold on Windows; pass another .ttf path as argv[1]).
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

BG = (0x2E, 0x31, 0x92)      # --color-indigo
ACCENT = (0xA6, 0xCE, 0x39)  # --color-lecture
FONT = sys.argv[1] if len(sys.argv) > 1 else r"C:\Windows\Fonts\segoeuib.ttf"
OUT = os.path.join("public", "icons")


def make(size: int) -> Image.Image:
    # Full-bleed square: iOS rounds the corners itself; also safe as a maskable icon
    im = Image.new("RGB", (size, size), BG)
    d = ImageDraw.Draw(im)
    font = ImageFont.truetype(FONT, int(size * 0.42))
    text = "ЗТ"
    l, t, r, b = d.textbbox((0, 0), text, font=font)
    x = (size - (r - l)) / 2 - l
    y = (size - (b - t)) / 2 - t - size * 0.03
    d.text((x, y), text, font=font, fill="white")
    # accent underline
    w, h = size * 0.34, max(2, size * 0.035)
    top = size * 0.72
    d.rounded_rectangle(((size - w) / 2, top, (size + w) / 2, top + h), radius=h / 2, fill=ACCENT)
    return im


os.makedirs(OUT, exist_ok=True)
for name, s in [("icon-192.png", 192), ("icon-512.png", 512), ("apple-touch-icon.png", 180)]:
    make(s).save(os.path.join(OUT, name))
    print("wrote", os.path.join(OUT, name))
