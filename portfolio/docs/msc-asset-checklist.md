# MSC: assets and open questions

## Opening (December 2026, owner revision)

The original MSC case-study page (AppDeploy), supplied by the owner as screenshots, is the source
of truth. Only the opening has been rebuilt so far; the rest of the page is unchanged until
reviewed.

- **Treatment:** Bubblr's story opening (shared component `app/components/case-study/StoryOpening.tsx`):
  metadata line, display title, summary, a 16:9 album frame with the shared counter and controls,
  then the details row. MSC keeps its own tone, copy and images.
- **Content, verbatim from the original:** "2026 • E-Commerce"; "Medicare Supply Chain (MSC)";
  the summary; Year "2025 · Ongoing project", Platform "Mobile & Desktop", Team "1 PM, 1 UX,
  3 Devs", Scope "End-to-End UI/UX Design". The original has no call to action in its opening.
- **Album (01 / 03), recovered unedited from the original page's source** into
  `app/assets/images/msc/original-page/` (web copies by `scripts/msc_presentation.py`):
  1. `msc-hero-1-overview.png` (1046×602, transparent): "MSC storefront on desktop and mobile"
  2. `msc-hero-2-buyer-center.webp` (900×640): "MSC Buyer Center dashboard"
  3. `msc-hero-3-admin.webp` (900×640): "MSC Admin dashboard with analytics"

Open:

- **Year.** The original shows 2026 in the metadata line and "2025 · Ongoing project" as the Year.
  Both are kept exactly as they appear (owner direction); the owner will confirm the timeline
  separately. The carousel caption keeps MSC's year hidden until then.
- **Frame.** The original frames the album at 16:11; it now uses Bubblr's 16:9 frame (owner
  direction), so screens are shown whole with a little dark space at the sides.

Done:

- **Email addresses in the screens (redacted, owner direction).** The storefront's and the Buyer
  Center's email addresses are covered in the web copies only, the same way as Bubblr's guardian
  email (`scripts/msc_presentation.py`, `EMAIL_BOXES`). The originals in `msc/original-page/`
  are untouched.
