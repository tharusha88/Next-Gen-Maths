"""python tools/scenery/phone-sizes.py <public/images>

Makes the "-sm" copies phones download instead of the full pictures. Run it
again whenever one of the originals changes. (The ridges' own -sm files come
from encode.py.)
"""
import sys
from pathlib import Path

from PIL import Image

# name: (width, quality). Widths are twice the size each one is shown at.
PICTURES = {
    'hero-classroom': (1088, 70),
    'hero-summit': (720, 74),
    'footer-team-climb': (1280, 70),
    'teacher-portrait': (560, 80),
}

folder = Path(sys.argv[1])
for name, (width, quality) in PICTURES.items():
    full = folder / f'{name}.webp'
    small = folder / f'{name}-sm.webp'
    picture = Image.open(full)
    size = (width, round(picture.height * width / picture.width))
    picture.resize(size, Image.LANCZOS).save(small, quality=quality, alpha_quality=80, method=6)
    print(name, size, full.stat().st_size // 1024, '->', small.stat().st_size // 1024, 'KB')
