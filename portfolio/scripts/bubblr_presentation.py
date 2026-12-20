"""Web exports of the owner's original Bubblr assets for the case study.

The originals in app/assets/images/bubblr/ are never modified. This script writes WebP copies
at the same pixel size (no upscaling, no cropping) to app/assets/images/bubblr-presentation/.

Two files are changed in their copies only:
- "Splash and Onboarding - 02.png": the guardian email address typed into the field is covered
  with the field's own colour, so no personal address is published (owner's instruction).
- "Hero and lifestyle photographs.jpg": the top 3 pixel rows are trimmed. They hold a stray
  white shape from the export (x 929-1069), which showed as a thin line along the top edge; no
  pixels are added or retouched, and the picture is otherwise unchanged (owner's instruction).

The files in app/assets/images/bubblr/original-page/ are the exports used on the owner's original
AppDeploy case-study page (December 2026 recovery). They are never modified either. Their WebP
files are copied byte for byte; the Home album PNGs are converted to lossless WebP. Two onboarding
screens show the guardian email address in the field; it is covered in the copies, as above.

Run from portfolio/:  python3 -I scripts/bubblr_presentation.py
"""

import shutil

from pathlib import Path

from PIL import Image, ImageDraw

SRC = Path("app/assets/images/bubblr")
OUT = Path("app/assets/images/bubblr-presentation")

FILES = {
    "Hero and lifestyle photographs.jpg": "hero-lifestyle",
    "The challenge.jpg": "the-challenge",
    "Problem statement.jpg": "problem-statement",
    "Frame 1686552977.png": "parent-and-child",
    "clean_bright_image_865x750 1.jpg": "children-on-sofa",
    "Splash and Onboarding - 1.png": "splash-onboarding-1",
    "Splash and Onboarding - 02.png": "splash-onboarding-2",
    "Splash and Onboarding - 03.png": "splash-onboarding-3",
    "Home page - 01.png": "home-1",
    "Home page - 02.png": "home-2",
    "Home page - 03.png": "home-3",
    "Explore page - 01.png": "explore-1",
    "Explore page - 02.png": "explore-2",
    "Explore page - 03.png": "explore-3",
    "Profile.png": "profile",
    "Free mockup of female hand holding iPhone 14 Pro (Mockuuups Studio).jpg": "parental-control",
    "Frame 2147239888.png": "live-reactions",
    "Free iPhone 14 Pro on a Plane Mockup (Mockuuups Studio).jpg": "spaces-on-the-go",
}

# Email text in "Splash and Onboarding - 02.png" (pixel boxes in the original's coordinates).
# Each row of a box is filled with the colour of the empty field just to its right, so the
# field's own shading carries on and no trace of the address remains.
EMAIL_BOXES = [
    (58, 203, 178, 226),  # left phone, the field in focus
    (374, 204, 494, 217),  # right phone, the same field dimmed behind the sheet
]

ORIGINAL_PAGE = SRC / "original-page"

# Email text in the original page's onboarding screens (248x500), one box per screen.
ORIGINAL_EMAIL_BOXES = {
    "onboarding-grown-up-email.webp": (48, 172, 147, 183),
    "onboarding-waiting-for-approval.webp": (48, 173, 147, 180),
}

# Rows trimmed from the top of the hero photograph (the stray white shape covers rows 0-2).
HERO_TRIM_TOP = 3


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name, slug in FILES.items():
        im = Image.open(SRC / name)
        im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
        if slug == "hero-lifestyle":
            im = im.crop((0, HERO_TRIM_TOP, im.size[0], im.size[1]))
        if slug == "splash-onboarding-2":
            draw = ImageDraw.Draw(im)
            for x0, y0, x1, y1 in EMAIL_BOXES:
                for y in range(y0, y1 + 1):
                    draw.line((x0, y, x1, y), fill=im.getpixel((x1 + 6, y)))
        im.save(OUT / f"{slug}.webp", "WEBP", quality=90, method=6)
        print(f"{slug}.webp {im.size[0]}x{im.size[1]}")

    for path in sorted(ORIGINAL_PAGE.iterdir()):
        target = OUT / f"{path.stem}.webp"
        box = ORIGINAL_EMAIL_BOXES.get(path.name)
        if path.suffix == ".webp" and box is None:
            shutil.copyfile(path, target)
        else:
            im = Image.open(path).convert("RGBA")
            if box is not None:
                x0, y0, x1, y1 = box
                draw = ImageDraw.Draw(im)
                for y in range(y0, y1 + 1):
                    draw.line((x0, y, x1, y), fill=im.getpixel((x1 + 6, y)))
            im.save(target, "WEBP", lossless=True, method=6)
        print(f"{target.name} (original page)")


if __name__ == "__main__":
    main()
