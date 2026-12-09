"""Web exports of the owner's original Bubblr assets for the case study.

The originals in app/assets/images/bubblr/ are never modified. This script writes WebP copies
at the same pixel size (no upscaling, no cropping) to app/assets/images/bubblr-presentation/.

One file is changed in its copy only: in "Splash and Onboarding - 02.png" the guardian email
address typed into the field is covered with the field's own colour, so no personal address is
published (owner's instruction). Run from portfolio/:  python3 -I scripts/bubblr_presentation.py
"""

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


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name, slug in FILES.items():
        im = Image.open(SRC / name)
        im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
        if slug == "splash-onboarding-2":
            draw = ImageDraw.Draw(im)
            for x0, y0, x1, y1 in EMAIL_BOXES:
                for y in range(y0, y1 + 1):
                    draw.line((x0, y, x1, y), fill=im.getpixel((x1 + 6, y)))
        im.save(OUT / f"{slug}.webp", "WEBP", quality=90, method=6)
        print(f"{slug}.webp {im.size[0]}x{im.size[1]}")


if __name__ == "__main__":
    main()
