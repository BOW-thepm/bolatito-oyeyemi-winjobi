"""
RefuCare case study: web copies of the owner's RefuCare designs.

- The landing-page video (the case study's opening): a scroll through the owner's full-page
  Figma export, "Desktop - Landing page.png" (1440 x 7750, December 2026), kept as supplied in
  refucare/original/. The export's own browser bar (its top 80 pixels) stays fixed at the top
  of every frame while the page scrolls beneath it: it rests on the hero, scrolls to the
  footer and rests there. Nothing in the design is edited; frames are only cropped from it.
  Output: landing-page.mp4 (H.264, 1440 x 900, 30 fps, no sound) and a poster, its first frame.
- The mobile web app: the former portfolio's RefuCare mockup (public/lovable-uploads/
  refucare-hero.png), re-encoded only. It is also RefuCare's carousel card.
- The earlier 372-pixel screenshot (refucare/original/refucare-landing-page.webp) is kept;
  landing-page.webp is its copy without the browser bar.

Needs ffmpeg with libx264. Usage: python3 scripts/refucare_presentation.py
"""

import math
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "app/assets/images/refucare"
EXPORT = OUT / "original/Desktop - Landing page.png"

W, H, FPS = 1440, 900, 30
BAR = 80  # the export's own browser bar, in pixels
HOLD_START, SCROLL, HOLD_END = 2.5, 36.0, 2.5  # seconds


def ease(t: float) -> float:
    """Gentle start and finish, a steady pace between (cosine ease-in-out)."""
    return 0.5 - 0.5 * math.cos(math.pi * t)


def video() -> None:
    page = Image.open(EXPORT).convert("RGB")
    assert page.width == W, page.size
    bar = page.crop((0, 0, W, BAR))
    body = page.crop((0, BAR, W, page.height))
    window = H - BAR
    travel = body.height - window
    frames = round((HOLD_START + SCROLL + HOLD_END) * FPS)
    ffmpeg = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-an", "-c:v", "libx264",
         "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
         str(OUT / "landing-page.mp4")],
        stdin=subprocess.PIPE,
    )
    assert ffmpeg.stdin
    for i in range(frames):
        t = i / FPS
        p = min(1.0, max(0.0, (t - HOLD_START) / SCROLL))
        y = round(travel * ease(p))
        frame = Image.new("RGB", (W, H))
        frame.paste(bar, (0, 0))
        frame.paste(body.crop((0, y, W, y + window)), (0, BAR))
        if i == 0:
            frame.save(OUT / "landing-page-poster.webp", quality=90, method=6)
        ffmpeg.stdin.write(frame.tobytes())
    ffmpeg.stdin.close()
    assert ffmpeg.wait() == 0


def main() -> None:
    screenshot = Image.open(OUT / "original/refucare-landing-page.webp").convert("RGB")
    screenshot.crop((0, 21, screenshot.width, screenshot.height)).save(
        OUT / "landing-page.webp", lossless=True
    )
    mockup = Image.open(ROOT.parent / "public/lovable-uploads/refucare-hero.png").convert("RGB")
    mockup.save(OUT / "mobile-web.webp", quality=88, method=6)
    video()
    for name in ("landing-page.mp4", "landing-page-poster.webp", "mobile-web.webp"):
        print(name, (OUT / name).stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
