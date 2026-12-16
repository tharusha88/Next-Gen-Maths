"""python tools/scenery/footer-photo.py <photo> <public/images>

Turns the climbers photo into the footer's horizon: its upper sky is graded to
the morning blue of the page above, and its edges fade out to clear, while the
people and the rock stay solid.
"""
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1:3]

SIZE = (1792, 1000)  # twice the width it is shown at, so it stays crisp on sharp screens
BLUE = np.array([38, 104, 170], np.float32)  # the morning sky behind the footer
MAUVE = np.array([150, 118, 150], np.float32)  # between that blue and the gold
NAVY = np.array([3, 6, 17], np.float32)  # the footer's own colour


def smooth(lo, hi, x):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def enlarge(small):
    """The photo is only 645 px wide: clean it, scale it up, then draw its edges
    tight again. Edges are narrowed, not outlined, so no pale halos appear."""
    clean = cv2.fastNlMeansDenoisingColored(small, None, 3, 6, 5, 15).astype(np.float32)
    big = cv2.resize(clean, SIZE, interpolation=cv2.INTER_CUBIC)
    # Put back some of what scaling lost: shrunk again, it should match the photo
    lost = clean - cv2.resize(big, clean.shape[1::-1], interpolation=cv2.INTER_AREA)
    big += 0.7 * cv2.resize(lost, SIZE, interpolation=cv2.INTER_CUBIC)
    # Each side of an edge grows towards it until the blur between is gone
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    sharp = big.copy()
    for _ in range(4):
        grey = cv2.GaussianBlur(sharp @ np.array([0.3, 0.55, 0.15], np.float32), (0, 0), 2.4)
        bend = cv2.Laplacian(grey, cv2.CV_32F, ksize=3)
        side = np.clip(bend / 5, -1, 1)[..., None]
        low, high = cv2.erode(sharp, disc), cv2.dilate(sharp, disc)
        sharp += 0.3 * (np.maximum(side, 0) * (low - sharp) + np.maximum(-side, 0) * (high - sharp))
    big = big * 0.4 + cv2.GaussianBlur(sharp, (0, 0), 0.8) * 0.6
    # Depth in the rock and the clouds
    big += (big - cv2.GaussianBlur(big, (0, 0), 14)) * 0.15
    return np.clip(big, 0, 255)


rgb = enlarge(np.asarray(Image.open(src).convert("RGB")))
h, w = rgb.shape[:2]
y = np.linspace(0, 1, h, dtype=np.float32)[:, None]
x = np.linspace(0, 1, w, dtype=np.float32)[None]
light = rgb @ np.array([0.3, 0.55, 0.15], np.float32)

# The people and the rock: everything dark that is joined to the ground
dark = Image.fromarray(np.where(light < 62, 255, 0).astype(np.uint8)).copy()
for seed in range(0, w, 12):
    if dark.getpixel((seed, h - 2)) == 255:
        ImageDraw.floodfill(dark, (seed, h - 2), 128)
ground = Image.fromarray(np.where(np.asarray(dark) == 128, 255, 0).astype(np.uint8))
ground = ground.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.4))
ground = np.asarray(ground).astype(np.float32) / 255
# Below the skyline even the snow and the lit rock are ground
ground = np.maximum(ground, smooth(0.5, 0.64, y))

# Sky: gold only round the sun, through mauve, to the page's blue
away = np.hypot((x - 0.56) * 0.92, (y - 0.42) * 1.6)
tone = (light / 150)[..., None]
cool = MAUVE + (BLUE - MAUVE) * smooth(0.34, 0.6, away)[..., None]
sky = rgb + (cool * np.clip(tone, 0.5, 1.5) - rgb) * smooth(0.16, 0.56, away)[..., None]

# Ground: shadows lifted so the climbers' clothes and the rock can be seen
grey = light[..., None]
rock = (grey + (rgb - grey) * 0.9) * (1 + 0.45 * np.exp(-grey / 45)) + NAVY * 0.4

solid = ground[..., None]
graded = np.clip(sky * (1 - solid) + rock * solid, 0, 255)

# Sky fades out upwards, everything fades out sideways and at the foot
sky_alpha = smooth(0.0, 0.27, y) * (1 - 0.25 * smooth(0.36, 0.66, away))
alpha = sky_alpha * (1 - ground) + ground
alpha = alpha * smooth(0, 0.24, x) * smooth(0, 0.2, 1 - x) * smooth(0, 0.3, 1 - y)

im = Image.fromarray(np.concatenate([graded, alpha[..., None] * 255], -1).astype(np.uint8), "RGBA")
path = os.path.join(out, "footer-climbers.webp")
im.save(path, quality=80, method=6, alpha_quality=85)
print(f"{path} {os.path.getsize(path) // 1024} KB")
