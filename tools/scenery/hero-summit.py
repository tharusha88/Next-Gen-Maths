"""
Hero screen 3: Sir on the summit, cut out so the site's own stars show behind.

    python tools/scenery/hero-summit.py "Sashika resources/8 (1).jpeg" public/images

- Sir and the snowy top under his boots are cut out (GrabCut, with the
  hand-placed hints below); the photo's own sky and far mountains go;
- the snow and rock are cooled to the night's blue and die away at the sides
  and the bottom; the low sun's warm rim on him stays.

The stone letters and the dust come from summit-dust.py. Needs opencv-python,
numpy and Pillow. Hints are in pixels of the 848 x 1264 original.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ZOOM = 2
CROP = (0, 225, 848, 1085)  # left, top, right, bottom
NIGHT = np.array([6, 18, 41], np.float32)

# Sir, drawn a little outside his outline
MAYBE = [(384, 290), (392, 254), (425, 240), (460, 254), (468, 300), (466, 318), (490, 330), (498, 352), (535, 370),
         (592, 455), (588, 490), (540, 552), (510, 580), (514, 660), (530, 780), (540, 850), (545, 914), (498, 914),
         (490, 850), (468, 770), (446, 690), (440, 770), (444, 860), (372, 884), (360, 862), (388, 820), (382, 740),
         (370, 640), (366, 580), (336, 548), (306, 480), (308, 440), (345, 372), (384, 345), (392, 330)]
SURE = [
    [(400, 268), (425, 255), (450, 265), (455, 310), (440, 342), (415, 340), (400, 310)],
    [(385, 365), (420, 350), (480, 350), (520, 385), (505, 450), (505, 590), (380, 590), (372, 450)],
    [(345, 400), (365, 385), (365, 440), (345, 500), (325, 480), (325, 450)],
    [(525, 385), (570, 450), (570, 480), (535, 520), (525, 510), (545, 465), (515, 420)],
    [(385, 600), (430, 600), (428, 690), (425, 820), (400, 825), (398, 740)],
    [(445, 600), (500, 600), (508, 700), (522, 840), (500, 845), (480, 750)],
    [(385, 848), (430, 838), (430, 852), (385, 868)],
    [(505, 865), (528, 862), (532, 900), (508, 902)],
    [(402, 320), (456, 318), (452, 344), (430, 350), (408, 340)],  # beard
    [(513, 524), (530, 523), (535, 538), (522, 543)],  # watch
]
# Sky and far hills showing through
NEVER = [
    [(436, 665), (441, 665), (462, 775), (482, 800), (442, 800), (438, 740)],
    [(352, 500), (362, 470), (369, 480), (369, 520), (360, 528)],
    [(512, 465), (524, 462), (515, 520), (508, 525)],
]
# The top he stands on, left to right along its skyline
TOP = [(0, 1060), (55, 1010), (85, 960), (140, 938), (215, 925), (222, 895), (262, 845), (300, 833), (345, 812),
       (385, 815), (445, 798), (478, 798), (540, 806), (600, 830), (660, 862), (720, 884), (770, 905), (848, 925),
       (848, 1264), (0, 1264)]


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def cut_out(big, size):
    hints = np.full(size, cv2.GC_BGD, np.uint8)
    cv2.fillPoly(hints, [np.array(MAYBE, np.int32)], cv2.GC_PR_FGD)
    for shape in SURE:
        cv2.fillPoly(hints, [np.array(shape, np.int32)], cv2.GC_FGD)
    for shape in NEVER:
        cv2.fillPoly(hints, [np.array(shape, np.int32)], cv2.GC_BGD)
    mask = cv2.resize(hints, big.shape[1::-1], interpolation=cv2.INTER_NEAREST)
    cv2.setRNGSeed(7)
    cv2.grabCut(big, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    solid = np.isin(mask, (1, 3)).astype(np.uint8) * 255
    solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    solid = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
    _, labels, stats, _ = cv2.connectedComponentsWithStats(solid)
    solid = (labels == 1 + np.argmax(stats[1:, 4])).astype(np.uint8)
    # Pale sky caught along his arms and between his legs
    grey = big.astype(np.int16)
    pale = (grey.min(2) > 120) & (grey.max(2) - grey.min(2) < 75)
    rows = np.arange(solid.shape[0])[:, None] / ZOOM
    edge = cv2.dilate(1 - solid, np.ones((23, 23), np.uint8)) > 0
    solid[pale & edge & (rows > 440) & (rows < 670)] = 0
    solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    # Small holes are never real: only the gaps at his arms and legs are
    _, holes, stats, _ = cv2.connectedComponentsWithStats(1 - solid)
    for i in range(1, len(stats)):
        if stats[i, 4] < 900:
            solid[holes == i] = 1
    solid = solid.astype(np.float32)
    return smoothstep(0.42, 0.8, cv2.GaussianBlur(solid, (0, 0), 2.6))


def main(source, out_dir):
    image = cv2.imread(source)
    size = image.shape[:2]
    big = cv2.resize(image, None, fx=ZOOM, fy=ZOOM, interpolation=cv2.INTER_LANCZOS4)
    sir = cut_out(big, size)
    rgb = cv2.cvtColor(big, cv2.COLOR_BGR2RGB).astype(np.float32)
    h, w = sir.shape
    y, x = np.mgrid[0:h, 0:w].astype(np.float32) / ZOOM
    luma = (rgb @ np.array([0.299, 0.587, 0.114], np.float32))[..., None]

    # Sir: only a touch cooler, so his skin and the sun on his sleeve stay
    person = rgb * np.array([0.93, 0.97, 1.08], np.float32)
    # Summit: moonlit blue, with a little of the sun left on the snow
    cool = luma * np.array([0.50, 0.68, 0.95], np.float32)
    ground = (cool * 0.86 + rgb * 0.14) * 0.86

    top = np.zeros(size, np.uint8)
    cv2.fillPoly(top, [np.array(TOP, np.int32)], 255)
    top = cv2.resize(top, (w, h), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255
    top = smoothstep(0.3, 0.8, cv2.GaussianBlur(top, (0, 0), 3))
    # Gone before the picture's own edges
    top *= smoothstep(20, 270, x) * (1 - smoothstep(610, 830, x)) * (1 - smoothstep(930, 1078, y))

    alpha = sir + top * (1 - sir)
    colour = person * sir[..., None] + ground * (top * (1 - sir))[..., None]
    straight = colour / np.maximum(alpha, 1e-4)[..., None]
    rgba = np.dstack([np.clip(straight, 0, 255), alpha * 255]).round().astype(np.uint8)
    picture = Image.fromarray(rgba, 'RGBA').crop([edge * ZOOM for edge in CROP])
    picture = picture.resize((1272, 1290), Image.LANCZOS)

    out = Path(out_dir)
    picture.save(out / 'hero-summit.webp', quality=82, alpha_quality=88, method=6)
    # Browsers without WebP: the same picture on the sky's middle colour
    flat = Image.new('RGB', picture.size, tuple(int(c) for c in NIGHT))
    flat.paste(picture, mask=picture.getchannel('A'))
    flat.save(out / 'hero-summit.jpg', quality=80, optimize=True, progressive=True)
    print(picture.size, [(p.name, p.stat().st_size // 1024) for p in out.glob('hero-summit*')])


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
