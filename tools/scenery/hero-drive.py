"""
Hero screen 4: Sir at the wheel, with the site's own night outside his window.

    python tools/scenery/hero-drive.py "Sashika resources/1.jpeg" public/images

Writes two see-through pictures of the same size, shown one over the other:
- hero-drive: Sir and the car, at the photo's own size, cooled and darkened to
  night. The window is cut out of it and its edges melt away;
- hero-drive-city: the photo's own skyline, turned to night, with lights in its
  towers. The page moves it slowly behind the window (drive.css).

Needs opencv-python, numpy and Pillow. Places are in pixels of the 1440 x 720
original.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

NIGHT = np.array([6, 18, 41], np.float32)  # #061229, the sky's middle (RGB)
HORIZON = 322
SMALL = 960  # width of the phones' copies

# The side window, drawn a little outside its frame
WINDOW = [(0, 225), (170, 160), (340, 98), (480, 62), (640, 36), (800, 28), (960, 28), (960, 100), (935, 140),
          (922, 166), (898, 173), (897, 204), (904, 222), (904, 240), (918, 262), (918, 345), (885, 385), (500, 405), (180, 425),
          (0, 425)]
# The door mirror and the steering wheel, in front of it
FRONT = [
    [(0, 250), (70, 252), (112, 290), (118, 335), (60, 330), (30, 390), (0, 390)],
    [(28, 345), (50, 314), (90, 308), (128, 330), (165, 385), (205, 470), (190, 500), (60, 470)],
]
rng = np.random.default_rng(5)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def blur(picture, sigma):
    return cv2.GaussianBlur(picture, (0, 0), sigma)


def find_window(rgb, luma):
    """How much of each pixel is daylight seen through the side window."""
    frame = np.zeros(luma.shape, np.uint8)
    cv2.fillPoly(frame, [np.array(WINDOW, np.int32)], 1)
    skin = blur(rgb[..., 0] - rgb[..., 2], 1.2) > 26
    y = np.mgrid[0:luma.shape[0], 0:luma.shape[1]][0]
    glass = ((frame > 0) & (luma > 92) & ~(skin & (y < 300))).astype(np.uint8)
    glass = cv2.morphologyEx(glass, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    _, labels, stats, _ = cv2.connectedComponentsWithStats(glass)
    glass = (labels == 1 + np.argmax(stats[1:, 4])).astype(np.uint8)
    # Dark spots inside it are towers and trees, not car
    _, holes, stats, _ = cv2.connectedComponentsWithStats(1 - glass)
    for i in range(1, len(stats)):
        if stats[i, 4] < 2500:
            glass[holes == i] = 1
    for shape in FRONT:
        cv2.fillPoly(glass, [np.array(shape, np.int32)], 0)
    # Solid inside, and by brightness along the edge, which keeps single hairs
    inside = cv2.erode(glass, np.ones((5, 5), np.uint8)).astype(np.float32)
    near = cv2.dilate(glass, np.ones((7, 7), np.uint8)).astype(np.float32)
    edge = near * smoothstep(70, 165, luma) * (1 - blur((skin & (y < 300)).astype(np.float32), 0.8))
    return blur(np.maximum(blur(inside, 0.8), edge) * blur(frame.astype(np.float32), 0.6), 0.6)


def grade_car(rgb, luma, x, y):
    chroma = blur(rgb.max(2) - rgb.min(2), 2)
    grey = (1 - smoothstep(16, 44, chroma))[..., None]
    cool = luma[..., None] * np.array([0.66, 0.86, 1.2], np.float32)
    car = rgb * (1 - grey * 0.8) + cool * grey * 0.8
    # Night: less light, most of all in what was sunlit, but his face stays clear
    car = 255 * (car / 255) ** 1.12 * 0.8
    face = np.exp(-(((x - 1010) / 190) ** 2 + ((y - 215) / 190) ** 2))[..., None]
    car *= 0.84 + 0.24 * face
    bright = np.clip(car.max(2, keepdims=True), 1, None)
    car *= np.minimum(1, (150 + 0.28 * np.maximum(bright - 150, 0)) / bright)
    # Daylight in the windscreen and the rear window
    other = smoothstep(120, 190, luma) * np.maximum((y < 125) * (x < 262), (x > 1375) * (y < 290))
    other = blur(cv2.dilate(other.astype(np.float32), np.ones((5, 5))), 1.2)[..., None]
    return car * (1 - other) + NIGHT * 1.1 * other


def make_city(rgb, luma, window, x, y):
    """The skyline at night. Past the window's edge the haze simply goes on."""
    weight = blur((window > 0.95).astype(np.float32), 0.1)
    # The day sky behind the towers: the brightest thing around each spot
    sky = blur(cv2.dilate(luma * weight, np.ones((5, 151))), 12)
    tower = smoothstep(14, 46, sky - luma) * weight * smoothstep(150, 170, y) * (1 - smoothstep(HORIZON, HORIZON + 8, y))
    # (the mirror is not a tower)
    tower = blur(tower * smoothstep(125, 150, x), 1.6)

    glow = np.exp(-(np.abs(y - HORIZON) / 62) ** 1.4) * (y < HORIZON) + (y >= HORIZON) * np.exp(-(y - HORIZON) / 26)
    haze = 0.62 * glow
    colour = np.broadcast_to(np.array([58, 108, 150], np.float32), rgb.shape).copy()
    warm = (0.45 * np.exp(-((y - HORIZON) / 20) ** 2))[..., None]
    colour = colour * (1 - warm) + np.array([232, 160, 96], np.float32) * warm
    alpha = haze
    colour = colour * alpha[..., None]  # from here on, colour is already weighed by alpha
    for layer, cover in (
        (np.broadcast_to(np.array([15, 31, 58], np.float32), rgb.shape), tower * 0.94),
        (np.broadcast_to(np.array([8, 18, 36], np.float32), rgb.shape), smoothstep(HORIZON + 4, HORIZON + 22, y) * 0.82),
    ):
        colour = layer * cover[..., None] + colour * (1 - cover[..., None])
        alpha = cover + alpha * (1 - cover)

    # Lit rooms, and street lamps along the horizon with their shine on the road
    lights = np.zeros_like(rgb)
    amber, white = np.array([255, 190, 112], np.float32), np.array([190, 226, 255], np.float32)
    rows, columns = np.where(tower > 0.8)
    rooms = {(r // 5 * 5, c // 4 * 4) for r, c in zip(rows, columns)}
    for r, c in sorted(rooms):
        if rng.random() < 0.2:
            lights[r:r + 2, c:c + 2] = (amber if rng.random() < 0.7 else white) * rng.uniform(0.15, 0.85) ** 1.3
    for c in range(40, 1000, 1):
        if rng.random() < 0.06:
            tint = (amber if rng.random() < 0.8 else white) * rng.uniform(0.5, 1)
            cv2.circle(lights, (c, HORIZON - int(rng.integers(0, 12))), int(rng.integers(1, 4)), tint.tolist(), -1)
            lights[HORIZON + 10:HORIZON + 46, c:c + 3] += tint * 0.16 * np.linspace(1, 0, 36)[:, None, None]
    lights = np.minimum(blur(lights, 1.15) * 1.3 + blur(lights, 6) * 1.1, 255)
    shine = lights.max(2) / 255
    colour = (colour + lights) / np.maximum(alpha + shine, 1e-3)[..., None]
    alpha = np.minimum(alpha + shine * (1 - alpha), 1)
    # Never past the window: it would show through the car's faded edges
    alpha = alpha * smoothstep(30, 190, x) * (1 - smoothstep(960, 1010, x)) * (1 - smoothstep(385, 420, y))
    return colour, alpha


def save(colour, alpha, out, name, quality):
    rgba = np.dstack([np.clip(colour, 0, 255), np.clip(alpha, 0, 1) * 255]).round().astype(np.uint8)
    picture = Image.fromarray(rgba, 'RGBA')
    picture.save(out / f'{name}.webp', quality=quality, alpha_quality=90, method=6)
    small = picture.resize((SMALL, round(picture.height * SMALL / picture.width)), Image.LANCZOS)
    small.save(out / f'{name}-sm.webp', quality=quality - 10, alpha_quality=80, method=6)
    return picture


def main(source, out_dir):
    out = Path(out_dir)
    rgb = np.asarray(Image.open(source).convert('RGB'), np.float32)
    h, w = rgb.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    luma = rgb @ np.array([0.299, 0.587, 0.114], np.float32)

    window = find_window(rgb, luma)
    car = grade_car(rgb, luma, x, y)
    # Melt into the night: the left towards the words, then the other edges
    edge = smoothstep(10, 250, x + 0.25 * (y - 360)) * (1 - smoothstep(1345, 1436, x))
    edge = edge * smoothstep(0, 46, y) * (1 - smoothstep(590, 716, y))
    sir = save(car, (1 - window) * edge, out, 'hero-drive', 86)
    city = save(*make_city(rgb, luma, window, x, y), out, 'hero-drive-city', 78)

    # Browsers without WebP: both on the sky's middle colour
    flat = Image.new('RGBA', sir.size, (*(int(c) for c in NIGHT), 255))
    flat.alpha_composite(city)
    flat.alpha_composite(sir)
    flat.convert('RGB').save(out / 'hero-drive.jpg', quality=82, optimize=True, progressive=True)
    print(sir.size, [(p.name, p.stat().st_size // 1024) for p in sorted(out.glob('hero-drive*'))])


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
