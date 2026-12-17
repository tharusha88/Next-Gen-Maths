"""
The stone letters, dust and flying stones of hero screen 3.

    python tools/scenery/summit-dust.py public/images/summit [font.ttf]

Writes small see-through pictures. The page only moves and fades them
(src/story/hero/summit.css), so no video is needed:
- letter-m/a/t/h/s.webp: weathered rock, lit by the low sun at the left and by
  the night from above;
- dust-1/2/3.webp: billows of dust, warm on their sunny side;
- stones.webp: six chips of the same rock in a row.

Needs opencv-python, numpy and Pillow, and a heavy condensed font.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HEIGHT = 420  # of a letter, in pixels
PAD = 24
SUN = np.array([-0.80, 0.12, 0.42], np.float32)
SKY = np.array([0.25, -0.75, 0.60], np.float32)
WARM = np.array([255, 178, 98], np.float32)
COOL = np.array([120, 165, 215], np.float32)
rng = np.random.default_rng(11)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def noise(h, w, cell, octaves=5, gain=0.5):
    """Soft cloud noise, about 0 to 1; `cell` is the size of its largest lumps."""
    total, weight, amount = np.zeros((h, w), np.float32), 0.0, 1.0
    for _ in range(octaves):
        gh, gw = int(h / cell) + 4, int(w / cell) + 4
        grid = rng.random((gh, gw), dtype=np.float32)
        big = cv2.resize(grid, (int(gw * cell) + 1, int(gh * cell) + 1), interpolation=cv2.INTER_CUBIC)
        total += amount * big[:h, :w]
        weight += amount
        amount *= gain
        cell = max(cell / 2, 1.5)
    return total / weight


def cracks(h, w, count):
    """Thin dark lines between the cells of a random mosaic, bent by noise."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    x = x + 46 * (noise(h, w, 60) - 0.5)
    y = y + 46 * (noise(h, w, 60) - 0.5)
    near = np.full((2, h, w), 1e9, np.float32)
    for px, py in rng.random((count, 2)) * (w, h):
        d = np.hypot(x - px, y - py)
        near[1] = np.minimum(near[1], np.maximum(near[0], d))
        near[0] = np.minimum(near[0], d)
    return 1 - smoothstep(0.4, 4.2, near[1] - near[0])


def rock(mask, bevel, crack_count):
    """Turns a black and white shape into a lit piece of rock (RGBA)."""
    h, w = mask.shape
    # Chipped outline: move the edge in and out with noise
    inside = cv2.distanceTransform((mask > 0.5).astype(np.uint8), cv2.DIST_L2, 5)
    outside = cv2.distanceTransform((mask <= 0.5).astype(np.uint8), cv2.DIST_L2, 5)
    edge = inside - outside + 15 * (noise(h, w, 34) - 0.56) + 5 * (noise(h, w, 9) - 0.5)
    alpha = smoothstep(-0.8, 0.9, edge)

    crack = cracks(h, w, crack_count)
    height = bevel * np.sqrt(smoothstep(0, bevel * 1.5, edge))
    height += 15 * noise(h, w, 70) + 11 * noise(h, w, 22, 5, 0.62) - 7 * crack
    height = cv2.GaussianBlur(height, (0, 0), 0.8)
    gy, gx = np.gradient(height)
    normal = np.dstack([-gx, -gy, np.full_like(gx, 0.95)])
    normal /= np.linalg.norm(normal, axis=2, keepdims=True)

    grain = 0.72 + 0.56 * noise(h, w, 45, 6, 0.7)
    base = np.array([104, 108, 116], np.float32) * grain[..., None] * (1 - 0.55 * crack)[..., None]
    sun = np.clip(normal @ (SUN / np.linalg.norm(SUN)), 0, 1)[..., None]
    sky = np.clip(normal @ (SKY / np.linalg.norm(SKY)), 0, 1)[..., None]
    hollow = np.clip((height - cv2.GaussianBlur(height, (0, 0), 9)) / 9 + 0.85, 0.35, 1.15)[..., None]
    light = (1.25 * sun ** 1.5 * WARM + 1.05 * sky * COOL + 0.16 * COOL) / 255
    return np.dstack([np.clip(base * light * hollow, 0, 255), alpha * 255])


def save(rgba, path, quality=76):
    picture = Image.fromarray(rgba.round().astype(np.uint8), 'RGBA')
    picture.save(path, quality=quality, alpha_quality=80, method=6)
    print(path.name, picture.size, path.stat().st_size // 1024, 'KB')


def letter(char, font):
    left, top, right, bottom = font.getbbox(char)
    w, h = right - left + 2 * PAD, bottom - top + 2 * PAD
    shape = Image.new('L', (w, h))
    ImageDraw.Draw(shape).text((PAD - left, PAD - top), char, font=font, fill=255)
    if char == 'T':  # wide enough to show on both sides of Sir
        w = round(w * 1.42)
        shape = shape.resize((w, h), Image.BICUBIC)
    stone = rock(np.asarray(shape, np.float32) / 255, 22, 8)
    # Its foot crumbles away into the dust
    y = np.mgrid[0:h, 0:w][0] / h + 0.30 * (noise(h, w, 50) - 0.5)
    stone[..., 3] *= 1 - smoothstep(0.72, 0.97, y)
    return stone


def dust(size=512):
    """A billow: lumpy, thick in the middle, gone before its edges."""
    y, x = (np.mgrid[0:size, 0:size].astype(np.float32) / size - 0.5) * 2
    bend = [(noise(size, size, 150) - 0.5) * 90 for _ in range(2)]
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    lumps = cv2.remap(noise(size, size, 125, 7, 0.6), xx + bend[0], yy + bend[1], cv2.INTER_LINEAR,
                      borderMode=cv2.BORDER_REFLECT)
    lumps = (lumps - lumps.min()) / (lumps.max() - lumps.min())
    reach = np.hypot(x, y * 1.12) + 0.75 * (noise(size, size, 130) - 0.5)
    thick = (1 - smoothstep(0.12, 0.86, reach)) * smoothstep(0.08, 0.58, lumps)
    thick *= 1 - smoothstep(0.76, 0.97, np.hypot(x, y))
    # Each lump is bright towards the sun and dark on its far side
    soft = cv2.GaussianBlur(lumps, (0, 0), 5)
    gy, gx = np.gradient(soft)
    lit = np.clip(0.42 + 26 * (gx * 0.85 + gy * 0.45), 0, 1)[..., None]
    colour = np.array([38, 52, 78], np.float32) * (1 - lit) + np.array([178, 158, 142], np.float32) * lit
    return np.dstack([colour, 235 * thick ** 1.15])


def stones(size=96, count=6):
    strip = []
    for _ in range(count):
        angle = np.sort(rng.random(8) * 2 * np.pi)
        far = size * (0.34 + 0.12 * rng.random(8))
        points = np.stack([size / 2 + far * np.cos(angle), size / 2 + far * np.sin(angle) * 0.8], 1)
        shape = np.zeros((size, size), np.uint8)
        cv2.fillPoly(shape, [cv2.convexHull(points.astype(np.int32))], 255)
        strip.append(rock(shape.astype(np.float32) / 255, 16, 2))
    return np.hstack(strip)


def main(out_dir, font_file='C:/Windows/Fonts/impact.ttf'):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    font = ImageFont.truetype(font_file, round(HEIGHT / 0.79))
    for char in 'MATHS':
        save(letter(char, font), out / f'letter-{char.lower()}.webp')
    for i in range(3):
        save(dust(), out / f'dust-{i + 1}.webp', 60)
    save(stones(), out / 'stones.webp')


if __name__ == '__main__':
    main(*sys.argv[1:])
