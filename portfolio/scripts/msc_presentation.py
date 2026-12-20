"""Web copies of the MSC images recovered from the owner's original case-study page.

The files in app/assets/images/msc/original-page/ are the original page's own exports (the
AppDeploy page, December 2026) and are never modified. WebP files are copied byte for byte;
PNG files are converted to lossless WebP at the same pixel size. Output:
app/assets/images/msc-presentation/.

Two screens show an email address in their mock data; it is covered in the copies only, as for
Bubblr's guardian email (owner's instruction): each row of the text's box is filled with the
background colour just to its right, so the surface carries on and no trace of the address
remains. Those copies are saved as lossless WebP.

Run from portfolio/:  python3 -I scripts/msc_presentation.py
"""

import shutil
from pathlib import Path

from PIL import Image, ImageDraw

SRC = Path("app/assets/images/msc/original-page")
OUT = Path("app/assets/images/msc-presentation")

# Email text (pixel boxes in each original's coordinates) and the column sampled for the fill.
EMAIL_BOXES = {
    # The email address under the avatar on the storefront (white panel).
    "msc-hero-1-overview.png": ((781, 240, 897, 250), 903),
    # The email address in the Buyer Center banner (teal gradient), between "Email
    # Address:" and the bullet before "Last Login".
    "msc-hero-2-buyer-center.webp": ((478, 222, 559, 232), 561),
}


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for path in sorted(SRC.iterdir()):
        target = OUT / f"{path.stem}.webp"
        redact = EMAIL_BOXES.get(path.name)
        if path.suffix == ".webp" and redact is None:
            shutil.copyfile(path, target)
        else:
            im = Image.open(path)
            im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
            if redact is not None:
                (x0, y0, x1, y1), sample_x = redact
                draw = ImageDraw.Draw(im)
                for y in range(y0, y1 + 1):
                    draw.line((x0, y, x1, y), fill=im.getpixel((sample_x, y)))
            im.save(target, "WEBP", lossless=True, method=6)
        print(target.name)


if __name__ == "__main__":
    main()
