"""python tools/scenery/encode.py <rawDir> <public/images/scene>

Turns the raw renders into the WebP files the page loads: two sizes of each
ridge (phones get the small one), the skies, the drifting mist and the student.
"""
import glob
import os
import re
import sys

import numpy as np
from PIL import Image, ImageFilter

raw, out = sys.argv[1:3]
os.makedirs(out, exist_ok=True)


def load(name):
    path = glob.glob(f"{raw}/{name}.*.rgba")[0]
    w, h = map(int, re.search(r"\.(\d+)x(\d+)\.", path).groups())
    return Image.frombytes("RGBA", (w, h), open(path, "rb").read())


def bleed(im):
    """Carry the edge colour into clear pixels, so scaling never shows a dark line."""
    a = np.asarray(im).astype(np.float32)
    rgb, alpha = a[..., :3], a[..., 3:]
    for x in range(rgb.shape[1]):
        solid = np.argmax(alpha[:, x, 0] > 250)
        rgb[:solid, x] = rgb[min(solid + 1, rgb.shape[0] - 1), x]
    return Image.fromarray(np.concatenate([rgb, alpha], -1).astype(np.uint8), "RGBA")


def save(im, name, quality, alpha_quality=90):
    im.save(f"{out}/{name}.webp", quality=quality, method=6, alpha_quality=alpha_quality)
    print(f"{name:24s} {os.path.getsize(f'{out}/{name}.webp') // 1024} KB")


# Far hills at dawn are mostly lit air: mauve along the crest, dissolving into
# the bright haze of the valley. (crest colour, valley colour, crest row, how
# much air, how much of the ground's own light and shade to keep)
AIR = {
    "far-dawn": ((206, 122, 108), (255, 182, 128), 0.28, 0.9, 2.2),
    "middle-dawn": ((150, 84, 82), (246, 160, 110), 0.52, 0.72, 1.5),
}


# White and pale grey words sit over the mountains at night: the brightest rock
# is held down so they always read, and the shadows keep their depth
NIGHT_LIMIT = {"near-night": 84, "middle-night": 88, "far-night": 88}


def haze(im, name):
    if name in NIGHT_LIMIT:
        a = np.asarray(im).astype(np.float32)
        limit = NIGHT_LIMIT[name]
        tone = a[..., :3].max(-1, keepdims=True)
        a[..., :3] *= limit * np.tanh(tone * 0.92 / limit) / np.maximum(tone, 1)
        return Image.fromarray(a.astype(np.uint8), "RGBA")
    if name not in AIR:
        return im
    crest, valley, start, amount, relief = AIR[name]
    a = np.asarray(im).astype(np.float32)
    down = np.clip((np.linspace(0, 1, a.shape[0], dtype=np.float32) - start) / (0.96 - start), 0, 1)[:, None, None]
    air = np.array(crest, np.float32) * (1 - down) + np.array(valley, np.float32) * down
    solid = a[..., 3] > 250
    grey = a[..., :3].mean(-1)
    smooth = np.asarray(Image.fromarray(np.where(solid, grey, grey[solid].mean()).astype(np.uint8)).filter(ImageFilter.GaussianBlur(40)))
    detail = np.where(solid, grey - smooth, 0)[..., None] * relief * (1 - 0.7 * down)
    mixed = np.clip(amount + (1 - amount) * down, 0, 1)
    a[..., :3] = np.clip(a[..., :3] * (1 - mixed) + air * mixed + detail, 0, 255)
    return Image.fromarray(a.astype(np.uint8), "RGBA")


for ridge, quality in (("near", 84), ("middle", 78), ("far", 78)):
    for look in ("night", "dawn"):
        im = haze(bleed(load(f"{ridge}-{look}")), f"{ridge}-{look}")
        big = 2400 if ridge == "near" else 1920
        for width, tag in ((big, ""), (1200, "-sm")):
            size = (width, round(width * im.height / im.width))
            save(im.resize(size, Image.LANCZOS), f"{ridge}-{look}{tag}", quality)

# The Milky Way is light on its own: its brightness becomes how solid it is
glow = np.asarray(load("sky-milkyway").convert("RGB").resize((960, 600), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32)
strength = np.maximum(glow.max(-1, keepdims=True), 4)
milky = np.concatenate([glow / strength * 255, np.clip((strength - 4) * 0.84, 0, 255)], -1)
save(Image.fromarray(milky.astype(np.uint8), "RGBA"), "sky-milkyway", 60, 92)

for sky, width, quality in (("predawn", 1920, 88), ("sunrise", 1920, 88), ("morning", 1600, 88)):
    im = load(f"sky-{sky}").convert("RGB")
    save(im.resize((width, round(width * im.height / im.width)), Image.LANCZOS), f"sky-{sky}", quality)

# The student, graded to sit in each light: moonlight takes most colour away,
# and against the sunrise they are nearly a silhouette
for look, colour, gain in (("night", 0.42, (0.74, 0.8, 0.9)), ("dawn", 0.6, (0.62, 0.5, 0.42))):
    a = np.asarray(load(f"student-{look}")).astype(np.float32)
    grey = a[..., :3] @ np.array([0.3, 0.55, 0.15], np.float32)
    rgb = (grey[..., None] + (a[..., :3] - grey[..., None]) * colour) * np.array(gain, np.float32)
    im = Image.fromarray(np.concatenate([np.clip(rgb, 0, 255), a[..., 3:]], -1).astype(np.uint8), "RGBA")
    save(im, f"student-{look}", 84)

# Mist that repeats sideways, for the slow drift between the ridges
w, h = 800, 200
rng = np.random.default_rng(5)
freq = np.hypot(np.fft.fftfreq(w)[None] * w * 0.42, np.fft.fftfreq(h)[:, None] * h * 1.9)
field = np.fft.ifft2(np.fft.fft2(rng.standard_normal((h, w))) * np.where(freq > 0, np.maximum(freq, 1.6) ** -1.75, 0)).real
field = (field - field.mean()) / field.std()
y = np.linspace(0, 1, h)[:, None]
shape = np.clip(y / 0.5, 0, 1) ** 1.5 * np.clip((1 - y) / 0.4, 0, 1) ** 1.2
alpha = np.clip(field * 0.3 + 0.36, 0, 1) * shape
mist = np.full((h, w, 4), 255, np.uint8)
mist[..., 3] = np.clip(alpha * 255, 0, 255)
save(Image.fromarray(mist, "RGBA"), "mist", 60, 50)
