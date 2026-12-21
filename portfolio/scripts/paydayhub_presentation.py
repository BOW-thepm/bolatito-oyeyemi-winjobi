"""Web copies of the PaydayHub images recovered from the owner's original case-study page.

The files in app/assets/images/paydayhub/original-page/ are the original page's own exports
(the AppDeploy page, December 2026) and are never modified. They are copied byte for byte to
app/assets/images/paydayhub-presentation/, except where personal details are covered.

The application review screen shows a guarantor's full phone number in its mock data. As with
the email addresses on the Bubblr and MSC screens, it is covered in the copy only: each row of
the number's box is filled with the card colour just to its right, and the copy is saved as
lossless WebP. Everything else on the screen is unchanged.

Run from portfolio/:  python3 -I scripts/paydayhub_presentation.py
"""

import shutil
from pathlib import Path

from PIL import Image, ImageDraw

SRC = Path("app/assets/images/paydayhub/original-page")
OUT = Path("app/assets/images/paydayhub-presentation")

# Personal details (pixel boxes in each original's coordinates) and the column sampled for the fill.
REDACT_BOXES = {
    # The guarantor's phone number under "Phone Number" in the review step.
    "paydayhub-application-3-review.webp": ((149, 571, 204, 580), 210),
}


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for path in sorted(SRC.iterdir()):
        target = OUT / path.name
        redact = REDACT_BOXES.get(path.name)
        if redact is None:
            shutil.copyfile(path, target)
        else:
            im = Image.open(path)
            im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
            (x0, y0, x1, y1), sample_x = redact
            draw = ImageDraw.Draw(im)
            for y in range(y0, y1 + 1):
                draw.line((x0, y, x1, y), fill=im.getpixel((sample_x, y)))
            im.save(target, "WEBP", lossless=True, method=6)
        print(target.name)


if __name__ == "__main__":
    main()
