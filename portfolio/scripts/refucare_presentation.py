"""
RefuCare case study: web copies of the owner's RefuCare images.

- The landing page: the owner's full-page screenshot (December 2026), kept as supplied in
  refucare/original/. The web copy only removes the screenshot's own browser bar (the top
  21 pixels), because the case study shows the page inside its own browser frame. Nothing
  inside the page is edited.
- The mobile web app: the former portfolio's RefuCare mockup (public/lovable-uploads/
  refucare-hero.png), re-encoded only.

Usage: python3 scripts/refucare_presentation.py
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "app/assets/images/refucare"
BROWSER_BAR = 21  # height of the screenshot's own browser bar, in pixels


def main() -> None:
    landing = Image.open(OUT / "original/refucare-landing-page.webp").convert("RGB")
    w, h = landing.size
    landing.crop((0, BROWSER_BAR, w, h)).save(OUT / "landing-page.webp", lossless=True)

    mockup = Image.open(ROOT.parent / "public/lovable-uploads/refucare-hero.png").convert("RGB")
    mockup.save(OUT / "mobile-web.webp", quality=88, method=6)

    for name in ("landing-page.webp", "mobile-web.webp"):
        print(name, Image.open(OUT / name).size)


if __name__ == "__main__":
    main()
