"""
Hero screen 2: Sir at his desk, melted into the site's night sky.

    python tools/scenery/hero-classroom.py "Sashika resources/14.jpeg" public/images

Writes a see-through picture, so the page's own stars show around him:
- Sir and his chair are cut out (GrabCut, with the hand-placed hints below);
- the blackboard itself goes; only its chalk stays, as a faint cyan light that
  dies away from him;
- the desk becomes a dark sheen under his hands, gone before the edges;
- the greys are cooled towards the sky's navy; his skin keeps its colour.

Needs opencv-python, numpy and Pillow. Hints are in pixels of the 1146 x 524
original.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ZOOM = 2
CROP = (330, 70, 1146, 524)  # left, top, right, bottom
NIGHT = np.array([6, 18, 41], np.float32)  # #061229, the sky's middle (RGB)
DESK_Y = 477

MAYBE = [(690, 492), (612, 497), (612, 468), (680, 372), (722, 290), (728, 212), (750, 205), (792, 205),
         (786, 160), (820, 130), (872, 130), (908, 165), (912, 203), (952, 207), (970, 230), (974, 290),
         (1010, 320), (1062, 410), (1074, 440), (1108, 470), (1108, 497), (1000, 482)]
SURE = [
    [(812, 175), (850, 150), (890, 175), (890, 235), (870, 275), (835, 275), (810, 235)],
    [(825, 285), (885, 285), (950, 290), (985, 400), (1040, 460), (950, 470), (760, 470), (690, 450), (745, 330), (770, 292)],
    [(745, 225), (790, 225), (800, 260), (760, 285), (745, 285)],
    [(905, 225), (950, 225), (955, 285), (920, 280)],
    [(1030, 444), (1050, 442), (1056, 452), (1042, 462)],  # watch
]

# Board and wall showing just past each shoulder and the right sleeve, the same grey as the suit
NEVER = [
    [(690, 262), (736, 262), (735, 280), (731, 295), (725, 307), (719, 320), (711, 333), (690, 345)],
    [(964, 262), (964, 273), (968, 285), (973, 295), (978, 306), (984, 318), (990, 328), (997, 335), (1001, 343),
     (1007, 350), (1012, 358), (1015, 364), (1017, 371), (1026, 375), (1034, 385), (1041, 393), (1046, 404),
     (1050, 413), (1055, 418), (1058, 432), (1080, 432), (1080, 262)],
]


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
    solid = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    _, labels, stats, _ = cv2.connectedComponentsWithStats(solid)
    solid = (labels == 1 + np.argmax(stats[1:, 4])).astype(np.float32)
    # Round off the steps in the outline, pull it in a little, feather it
    round_ = cv2.GaussianBlur(solid, (0, 0), 4)
    return smoothstep(0.42, 0.78, round_)


def main(source, out_dir):
    image = cv2.imread(source)
    size = image.shape[:2]
    big = cv2.resize(image, None, fx=ZOOM, fy=ZOOM, interpolation=cv2.INTER_LANCZOS4)
    sir = cut_out(big, size)
    rgb = cv2.cvtColor(big, cv2.COLOR_BGR2RGB).astype(np.float32)
    h, w = sir.shape
    y, x = np.mgrid[0:h, 0:w].astype(np.float32) / ZOOM
    luma = rgb @ np.array([0.299, 0.587, 0.114], np.float32)

    # Cool the greys (suit, chair, shirt) and leave coloured things (skin)
    chroma = cv2.GaussianBlur(rgb.max(2) - rgb.min(2), (0, 0), 3)
    grey = (1 - smoothstep(18, 46, chroma))[..., None]
    cool = luma[..., None] * np.array([0.72, 0.90, 1.18], np.float32)
    # (less in the highlights, so his shirt stays white)
    grey *= (0.85 - 0.45 * smoothstep(120, 210, luma))[..., None]
    person = rgb * (1 - grey) + cool * grey
    # His lower half sinks gently into the dark, like on screen 1
    person *= (1 - 0.3 * smoothstep(330, 480, y))[..., None]

    # Chalk: whatever is brighter than the board around it
    board = cv2.GaussianBlur(cv2.erode(luma, np.ones((9, 9))), (0, 0), 14)
    chalk = smoothstep(16, 110, luma - board)
    around = np.exp(-(((x - 850) / 250) ** 2 + ((y - 215) / 165) ** 2))
    chalk *= around * 0.36 * (1 - smoothstep(300, 345, y)) * smoothstep(70, 140, y) * (1 - smoothstep(1050, 1130, x))
    chalk_colour = np.array([150, 226, 245], np.float32)

    # Desk: dark sheen, strongest under his hands
    desk = smoothstep(DESK_Y - 1.5, DESK_Y + 1.5, y) * np.exp(-(np.abs(x - 860) / 255) ** 4) * (1 - smoothstep(488, 521, y))
    desk_colour = NIGHT * 0.7 + luma[..., None] * np.array([0.22, 0.36, 0.50], np.float32)

    # Stack: chalk, desk, Sir
    alpha = chalk
    colour = np.broadcast_to(chalk_colour, rgb.shape) * alpha[..., None]
    for layer, cover in ((desk_colour, desk * 0.9), (person, sir * (1 - smoothstep(486, 506, y)))):
        colour = layer * cover[..., None] + colour * (1 - cover[..., None])
        alpha = cover + alpha * (1 - cover)
    straight = colour / np.maximum(alpha, 1e-4)[..., None]
    rgba = np.dstack([np.clip(straight, 0, 255), alpha * 255]).round().astype(np.uint8)

    left, top, right, bottom = (edge * ZOOM for edge in CROP)
    picture = Image.fromarray(rgba, 'RGBA').crop((left, top, right, bottom))
    out = Path(out_dir)
    picture.save(out / 'hero-classroom.webp', quality=84, alpha_quality=90, method=6)
    # Browsers without WebP: the same picture on the sky's middle colour
    flat = Image.new('RGB', picture.size, tuple(int(c) for c in NIGHT))
    flat.paste(picture, mask=picture.getchannel('A'))
    flat.save(out / 'hero-classroom.jpg', quality=82, optimize=True, progressive=True)
    print(picture.size, [(p.name, p.stat().st_size // 1024) for p in out.glob('hero-classroom*')])


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
