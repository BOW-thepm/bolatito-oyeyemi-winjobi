"""
Property Boss case study: web copies of screens captured from the live product
(https://propboss-web.vercel.app, 21 December 2026), at 2x, with the site's floating
customer-care widget hidden and the header hidden on section captures. Nothing inside the
interface is edited: each capture is only cropped to its section and resized.

Usage: python3 scripts/property_boss_live_captures.py <folder of raw captures>
"""

import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "app/assets/images/property-boss/live-site"

# name: (raw capture, crop box in CSS pixels at 1440 wide (desktop) or 390 wide (mobile))
DESKTOP = {
    "home-hero": ("hero.png", (0, 0, 1440, 830)),
    "home-calculator": ("maths.png", (0, 70, 1440, 900)),
    "home-flywheel": ("flywheel.png", (0, 80, 1440, 680)),
    "home-comparison": ("compare.png", (0, 0, 1440, 620)),
    "home-trust": ("trust.png", (0, 80, 1440, 600)),
    "invest-hero": ("invest-hero.png", (0, 0, 1440, 820)),
    "invest-lockups": ("invest-lockups.png", (0, 60, 1440, 580)),
    "invest-where": ("invest-where.png", (0, 60, 1440, 590)),
    "invest-journey": ("invest-journey.png", (0, 0, 1440, 900)),
}
MOBILE = {
    "mobile-hero": "m-hero.png",
    "mobile-vault": "m-vault.png",
    "mobile-calculator": "m-maths.png",
    "mobile-trust": "m-trust.png",
    "mobile-comparison": "m-compare.png",
    "mobile-care": "m-care.png",
}


def main(raw: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (src, box) in DESKTOP.items():
        im = Image.open(raw / src).convert("RGB").crop(tuple(v * 2 for v in box))
        im = im.resize((1800, round(im.height * 1800 / im.width)), Image.LANCZOS)
        im.save(OUT / f"{name}.webp", quality=84, method=6)
        print(name, im.size)
    for name, src in MOBILE.items():
        im = Image.open(raw / src).convert("RGB")
        im = im.resize((585, round(im.height * 585 / im.width)), Image.LANCZOS)
        im.save(OUT / f"{name}.webp", quality=86, method=6)
        print(name, im.size)


if __name__ == "__main__":
    main(Path(sys.argv[1]))
