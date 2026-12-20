#!/usr/bin/env python3
"""HANASO — PWA icon generator (Phase-3 CP-1).

Generates the app icons from the brand palette, dependency-free (Pillow):
  public/icons/icon-192.png      any-purpose icon
  public/icons/icon-512.png      any-purpose icon
  public/icons/maskable-512.png  full-bleed maskable icon (safe zone 80%)
  public/icons/apple-180.png     apple-touch icon (no alpha)
  public/icons/favicon-32.png    browser tab
  public/icons/favicon-16.png    browser tab (small)

Palette: paper #faf7ef, indigo #173049, shu #c2401c.
The glyph is the kana «は» — the first sound of HANASO (话す/はなす).
Run: python3 apps/web/scripts/generate-pwa-icons.py
"""
from __future__ import annotations

import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PAPER = (250, 247, 239, 255)
INDIGO = (23, 48, 73, 255)
SHU = (194, 64, 28, 255)
FONT = "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf"
OUT = Path(__file__).resolve().parents[1] / "public" / "icons"


def glyph_font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def draw_mark(size: int, *, full_bleed: bool, radius_ratio: float) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0) if not full_bleed else INDIGO)
    draw = ImageDraw.Draw(img)
    if not full_bleed:
        radius = int(size * radius_ratio)
        draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=INDIGO)
    # The kana sits in the central safe zone (maskable: 80% safe → glyph ≈ 52%).
    glyph_size = int(size * (0.52 if full_bleed else 0.56))
    font = glyph_font(glyph_size)
    bbox = draw.textbbox((0, 0), "は", font=font, anchor="lt")
    gw, gh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - gw) / 2 - bbox[0]
    y = (size - gh) / 2 - bbox[1] - size * 0.01
    draw.text((x, y), "は", font=font, fill=PAPER, anchor="lt")
    # The shu dot — the brand's accent, top-left of the glyph block.
    dot = max(2, int(size * 0.055))
    cx, cy = size * 0.23, size * 0.23
    draw.ellipse((cx - dot, cy - dot, cx + dot, cy + dot), fill=SHU)
    return img


def save(name: str, img: Image.Image) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / name, "PNG", optimize=True)
    print(f"  {name} {img.size[0]}x{img.size[1]}  {os.path.getsize(OUT / name)} bytes")


def main() -> None:
    print("HANASO PWA icons →", OUT)
    save("icon-192.png", draw_mark(192, full_bleed=False, radius_ratio=0.22))
    save("icon-512.png", draw_mark(512, full_bleed=False, radius_ratio=0.22))
    save("maskable-512.png", draw_mark(512, full_bleed=True, radius_ratio=0))
    save("apple-180.png", draw_mark(180, full_bleed=True, radius_ratio=0))
    save("favicon-32.png", draw_mark(32, full_bleed=False, radius_ratio=0.24))
    save("favicon-16.png", draw_mark(16, full_bleed=False, radius_ratio=0.24))


if __name__ == "__main__":
    main()
