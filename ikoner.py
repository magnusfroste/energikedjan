#!/usr/bin/env python3
"""ikoner.py – genererar appikoner ur samma form som favicon.svg."""
import os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")
PAPPER = (251, 247, 239, 255)
GULD = (217, 162, 27, 255)
TEAL = (31, 111, 107, 255)
ROD = (201, 69, 61, 255)
TEAL2 = (18, 155, 140, 255)

# blixt i 0..64-koordinater (samma som favicon.svg)
BLIXT = [(34, 6), (18, 36), (30, 36), (26, 58), (44, 28), (31, 28)]


def rita(size, kant=True, radie=None):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = radie if radie is not None else int(0.22 * size)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=r * 4, fill=PAPPER)
    k = S / 64.0
    pts = [(x * k, y * k) for x, y in BLIXT]
    if kant:
        d.polygon(pts, fill=GULD, outline=TEAL, width=max(2, int(3 * k)))
    else:
        d.polygon(pts, fill=GULD)
    d.ellipse([(18 - 4) * k, (36 - 4) * k, (18 + 4) * k, (36 + 4) * k], fill=TEAL2)
    d.ellipse([(44 - 4) * k, (28 - 4) * k, (44 + 4) * k, (28 + 4) * k], fill=ROD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    rita(512).save(os.path.join(PUB, "icon-512.png"))
    rita(192).save(os.path.join(PUB, "icon-192.png"))
    rita(512, radie=0).save(os.path.join(PUB, "icon-maskable-512.png"))
    rita(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    rita(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner klara")


main()
