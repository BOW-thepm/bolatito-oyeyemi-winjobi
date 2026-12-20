# Bubblr: content inventory and asset checklist

Status: **inventory and mapping only. The owner supplied the original asset collection
(18 files, `portfolio/app/assets/images/bubblr/`). No redesign or implementation until the
owner approves the proposed visual sequence below.**

## Sources inspected

| Source                                                                               | Result                                                                                                                                                                             |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/projects.ts` (legacy site, repository root)                                | Full original copy: description, metadata, challenge, solution, outcome and all eight sections with research points. **Recovered.**                                                |
| `src/components/BubblrCaseStudy.tsx`, `BubblrVisualRail.tsx`, `BubblrMockupSlot.tsx` | The original page reserved 19 image slots (hero + 18 across the eight sections). The slots accepted images uploaded in the browser only; nothing was ever saved to the repository. |
| `src/assets/bubblr-cover.jpg.asset.json`                                             | Record of `bubblr-cover.jpg` (170 KB) on Lovable's asset storage. The file itself is **not** in the repository.                                                                    |
| `src/assets/bubblr-case-study.jpg.asset.json` (deleted in commit `ebae3de`)          | Record of `bubblr-case-study.jpg` (20 KB) on Lovable's asset storage. File **not** in the repository.                                                                              |
| Every branch and the full git history                                                | No Bubblr image files. `main` holds nothing beyond the working branch.                                                                                                             |
| `public/lovable-uploads/`                                                            | No Bubblr files (other projects only).                                                                                                                                             |
| `portfolio/app/content/case-studies/bubblr.ts` (new site)                            | Same copy as the legacy data; every image is a labelled pending frame.                                                                                                             |
| Owner's screenshot of the original portfolio (288 × 2000 px)                         | Shows the real visuals in sequence, but too small to recover images or read text. Used only to identify which visuals exist.                                                       |
| Google Drive connector                                                               | Search refused: the connector lacks a permission. Not inspected.                                                                                                                   |
| Figma                                                                                | Not inspected: no file link yet.                                                                                                                                                   |

## Project metadata

| Field             | Original value                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Status                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Title             | Bubblr                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Confirmed                                |
| Short description | "A safe, playful social media app built for kids — bubbles instead of feeds, with guardrails parents can trust."                                                                                                                                                                                                                                                                                                                                                                                     | Original copy                            |
| Full description  | "Bubblr is a social media experience designed specifically for children. Instead of an endless public feed, kids share moments inside small, invite-only "bubbles" of approved friends and family. The product balances two audiences at once: children, who want expression, colour and play, and parents, who need visibility, consent and control. The case study covers the full arc — research, information architecture, visual identity, design system, and the final high-fidelity screens." | Original copy                            |
| Year              | 2026                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | **To confirm** (kept hidden on the site) |
| Category          | Social                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **To confirm** (kept hidden on the site) |
| Team              | 1 PM, 1 UX, 3 Devs, 1 Child-safety Advisor                                                                                                                                                                                                                                                                                                                                                                                                                                                           | **To confirm**                           |
| Disciplines       | Mobile App, Social, Kids Safety, UX/UI                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Original copy                            |

### Statistics to confirm (kept in the inventory, not deleted)

| Statistic                                                                                                                              | Where it appears                         | Status                         |
| -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------ |
| "3 taps" — To publish a moment                                                                                                         | Metrics row; Validation section; Outcome | **Unverified: confirm**        |
| "7–12" — Target age range                                                                                                              | Metrics row; section 01 ("aged 7 to 12") | **Confirm**                    |
| "2" — Audiences designed for                                                                                                           | Metrics row                              | **Confirm**                    |
| "1" — Shared design system                                                                                                             | Metrics row                              | **Confirm**                    |
| "Children completed a post in under three taps without prompting…"                                                                     | Section 08                               | **Unverified result: confirm** |
| "Guardians could state exactly who could see a given post…"                                                                            | Section 08                               | **Unverified result: confirm** |
| "Testing with kids and parents showed children could publish a moment in under three taps, while guardians reported clear confidence…" | Outcome                                  | **Unverified result: confirm** |
| "Minimum 48px touch targets"                                                                                                           | Section 06                               | Design spec: confirm           |

### Challenge, solution, outcome (original copy)

- **Challenge:** "Mainstream social platforms are built for adults: open feeds, vanity metrics, and strangers one tap away. Kids still want to share their world, and parents still want them to — but not on those terms. The design problem was to keep the joy of sharing while removing the exposure."
- **Solution:** "A bubble-based model replaces the public feed: every post lives inside a small, parent-approved circle. Friend requests route through a guardian approval flow, comments are limited to reactions and pre-moderated replies, and the visual language — soft bubbles, high-contrast colour, oversized touch targets, and plain-language copy — was tuned for readers as young as seven. A single design system carries the same components across the kid app and the parent dashboard."
- **Outcome:** "Testing with kids and parents showed children could publish a moment in under three taps, while guardians reported clear confidence in who could see it. The design system shipped as a reusable foundation for future Bubblr surfaces." (**unverified: confirm**)

## The eight storytelling sections (original copy, verbatim)

### 01 — Context: A social app that has to earn a parent's trust first

Bubblr set out to give children aged 7 to 12 a place to share photos, drawings and small
moments with the people who actually matter to them. Every decision had to satisfy two
users at once: the child using the app daily, and the guardian who decides whether it
stays installed. That dual mandate shaped the brief — playful enough for a seven-year-old
to love, legible enough for a parent to audit in seconds.

Original image caption: "Cover — child using Bubblr at home".

### 02 — Research: What kids want, what parents fear

Conversations with parents and observation sessions with children surfaced a consistent
split. Children described sharing as a way to be seen by a handful of people — cousins,
best friends, a grandparent. Parents described their anxiety in terms of reach: who can
see this, who can contact my child, and what happens when I'm not looking.

- Kids don't want followers; they want a small, familiar audience.
- Parents want visibility without becoming a full-time moderator.
- Public metrics (likes, follower counts) create pressure children aren't equipped for.
- Reading levels vary widely — copy has to work for a hesitant reader.

Original image caption: "Research synthesis board and user quotes".

### 03 — Strategy: Bubbles instead of feeds

The core product decision was to remove the public feed entirely. A bubble is a small,
invite-only circle — a family bubble, a class bubble, a best-friends bubble. Content is
posted into a bubble, never to the world, so privacy is structural rather than a setting
somebody has to find and switch on. Guardians approve the members of every bubble, which
turns safety into a one-time, deliberate action instead of constant surveillance.

Original image caption: "Bubble model diagram — post scoped to a circle".

### 04 — Information architecture: Two apps, one system

The kid experience is organised around three destinations: Bubbles, Create and Me.
Nothing else competes for attention. The guardian experience mirrors the same data
through a review lens — pending invites, bubble membership, and a running activity log.
Both surfaces are built from one component library, so a change to a card or a button
propagates everywhere.

- Kid app: Bubbles → Bubble → Post detail; Create; Me.
- Guardian app: Approvals, Bubbles & members, Activity, Settings.
- Shared primitives: bubble card, member chip, reaction row, approval sheet.

Original image caption: "Sitemap and user flows, kid app and guardian app".

### 05 — Interaction design: Three taps to share, zero dead ends

Posting was reduced to pick a bubble, add the moment, send. Comments are replaced by a
fixed set of reactions plus pre-moderated short replies, which removes the free-text risk
without removing the feeling of a response. Friend requests never reach the child
directly — they surface in the guardian queue, and the child sees the outcome, not the
request.

Original image caption: "Post creation flow — three screens".

### 06 — Visual identity: Playful, but never noisy

Soft, rounded bubble forms carry the brand across icons, cards and empty states. Colour is
high-contrast and used to signal meaning — each bubble gets its own hue so children can
navigate by colour before they navigate by name. Touch targets are oversized, type is set
large with generous line height, and every label uses plain, short language a
seven-year-old can read without help.

- Rounded, bubble-derived shape language across all components.
- Per-bubble colour coding for pre-literate navigation.
- Minimum 48px touch targets and large body type.
- Illustration used for guidance and empty states, not decoration.

Original image caption: "Logo, colour palette and type scale".

### 07 — Design system: A foundation for what ships next

Tokens for colour, type, spacing, radius and elevation feed a component library covering
navigation, cards, sheets, forms and the approval patterns unique to Bubblr. Documented
states — default, pressed, disabled, loading, empty and error — meant engineering could
build screens that weren't drawn, and future surfaces inherit the same behaviour for free.

Original image caption: "Component library and token sheet".

### 08 — Validation: Tested with both audiences

Sessions were run with children and, separately, with their guardians. Children completed
a post in under three taps without prompting and understood bubble colour as an
identifier immediately. Guardians could state exactly who could see a given post, which
was the single clearest signal that the privacy model was reading correctly. Remaining
friction sat in bubble creation, which was simplified into a named, colour-picked flow.

(**Results unverified: confirm before publishing.** The section stays in the inventory.)

Original image caption: "High-fidelity screens in device mockups".

## Asset checklist (planned slots, before the collection arrived)

The reconciliation against the supplied files is in
[Recovered asset collection](#recovered-asset-collection-owner-supplied) below.

Status key: **Recovered** (file in hand) · **Record only** (known to exist on Lovable's
storage; file not in the repository) · **Missing** (planned or visible in the original,
no file found). Ownership flag: lifestyle photographs need the owner's confirmation of
ownership or licensing before publishing; they are not assumed to be AI-generated.

| #   | Asset                                                           | Section                     | Original slot / evidence                                              | Status          | Ownership to confirm      |
| --- | --------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------- | --------------- | ------------------------- |
| 1   | Original copy: description, metadata, sections, research points | All                         | `src/data/projects.ts`                                                | **Recovered**   | —                         |
| 2   | Bubblr cover image (`bubblr-cover.jpg`, 170 KB)                 | Opening / project card      | Asset record                                                          | **Record only** | If a photograph: yes      |
| 3   | Bubblr case-study image (`bubblr-case-study.jpg`, 20 KB)        | Unknown (record deleted)    | Deleted asset record                                                  | **Record only** | If a photograph: yes      |
| 4   | Hero visual                                                     | Opening                     | Slot `bubblr-hero`; screenshot: child on a sofa with a phone          | **Missing**     | **Yes (lifestyle photo)** |
| 5   | Hero image: child using Bubblr at home                          | 01 Context                  | Slot `bubblr-screen-01`                                               | **Missing**     | **Yes (lifestyle photo)** |
| 6   | Research image                                                  | 02 Research                 | Slot `bubblr-screen-02`; screenshot: two women on a sofa with a phone | **Missing**     | **Yes (lifestyle photo)** |
| 7   | Research synthesis board and user quotes                        | 02 Research                 | Slot `bubblr-screen-03`; screenshot: grid of research cards           | **Missing**     | —                         |
| 8   | Bubble model diagram                                            | 03 Strategy                 | Slot `bubblr-screen-04`                                               | **Missing**     | —                         |
| 9   | Sitemap                                                         | 04 Information architecture | Slot `bubblr-screen-05`                                               | **Missing**     | —                         |
| 10  | User flows (kid app and guardian app)                           | 04 Information architecture | Slot `bubblr-screen-06`                                               | **Missing**     | —                         |
| 11  | Post flow, screen 01                                            | 05 Interaction design       | Slot `bubblr-screen-07`; screenshot: phone mockups                    | **Missing**     | —                         |
| 12  | Post flow, screen 02                                            | 05 Interaction design       | Slot `bubblr-screen-08`                                               | **Missing**     | —                         |
| 13  | Post flow, screen 03                                            | 05 Interaction design       | Slot `bubblr-screen-09`                                               | **Missing**     | —                         |
| 14  | Lifestyle image                                                 | 06 Visual identity          | Slot `bubblr-screen-10`                                               | **Missing**     | **Yes (lifestyle photo)** |
| 15  | Logo and wordmark                                               | 06 Visual identity          | Slot `bubblr-screen-11`                                               | **Missing**     | —                         |
| 16  | Colour and type (palette, "Aa" type sample)                     | 06 Visual identity          | Slot `bubblr-screen-12`; screenshot: "Aa" sample and swatches         | **Missing**     | —                         |
| 17  | Component library                                               | 07 Design system            | Slot `bubblr-screen-13`                                               | **Missing**     | —                         |
| 18  | Design tokens                                                   | 07 Design system            | Slot `bubblr-screen-14`                                               | **Missing**     | —                         |
| 19  | High-fidelity screen 01                                         | 08 Validation               | Slot `bubblr-screen-15`                                               | **Missing**     | —                         |
| 20  | High-fidelity screen 02                                         | 08 Validation               | Slot `bubblr-screen-16`                                               | **Missing**     | —                         |
| 21  | High-fidelity screen 03                                         | 08 Validation               | Slot `bubblr-screen-17`                                               | **Missing**     | —                         |
| 22  | High-fidelity screen 04                                         | 08 Validation               | Slot `bubblr-screen-18`                                               | **Missing**     | —                         |

### Visible in the owner's screenshot, section not yet certain

The screenshot of the original shows these, in order from the top. They probably overlap
the slots above; the exact match is confirmed once the files arrive.

| Seen in the screenshot                      | Likely section | Status                  | Ownership to confirm   |
| ------------------------------------------- | -------------- | ----------------------- | ---------------------- |
| Child on a sofa holding a phone (hero)      | Opening / 01   | Missing                 | **Yes**                |
| Single phone mockup                         | 01             | Missing                 | —                      |
| Two women on a sofa looking at a phone      | 02             | Missing                 | **Yes**                |
| Grid of five text cards                     | 02 (research)  | Missing                 | —                      |
| "Aa" type sample with colour swatches       | 06             | Missing                 | —                      |
| Two-phone mockup                            | 05             | Missing                 | —                      |
| Phone held in a hand, app on screen         | 05 or 08       | Missing                 | Check: photo or mockup |
| Passenger on a plane holding a phone        | 07 or 08       | Missing                 | **Yes**                |
| Single phone mockup, dark UI                | 07 or 08       | Missing                 | —                      |
| Phone held in a hand (second)               | 08             | Missing                 | Check: photo or mockup |
| Feature notes beside phone screens          | 08             | Missing                 | —                      |
| Feature cards with a parent and child photo | 08             | Missing                 | **Yes**                |
| "MSC ↗" next-project link                   | End            | — (handled by the site) | —                      |

### Copy differences to confirm

The screenshot's text is unreadable at its size. It may differ from the repository copy
(for example, its heading reads "bubblr" in lower case). The repository copy above is
treated as the original until the owner's source shows otherwise.

## Recovered asset collection (owner supplied)

Source: `Bubblr_Original_Assets.zip`, extracted unchanged to
`portfolio/app/assets/images/bubblr/` (18 files; the archive's `__MACOSX` metadata folder
was left out). Filenames, pixels and bytes are untouched; any web-sized versions made at
implementation will be new files generated from these, never replacements.

Metadata check: the 12 PNGs are Figma exports (`Software: Figma`, 72 dpi); the 6 JPEGs
carry no editing or provenance metadata. No file carries an AI-generation or stock-agency
marker. That neither proves nor disproves anything about origin, so ownership is still
asked below.

### 1. Complete inventory

Type key: **Screen** (flat product screen in a device frame, transparent background) ·
**Device mockup** (rendered phone, tilted or grouped, transparent) · **Photo mockup**
(Bubblr screen placed into a photograph) · **Lifestyle photo** (photograph, no product UI)
· **Showcase** (finished presentation image suited to an opening or closing moment).
No file in the collection is a research visual.

| #   | File                                                                      | Pixels   | Format     | Type                               | What it shows                                                                                                                     | sha256 (first 12) |
| --- | ------------------------------------------------------------------------- | -------- | ---------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| A1  | `Hero and lifestyle photographs.jpg`                                      | 1094×720 | JPEG       | Lifestyle photo · Showcase         | Smiling girl on a sofa at night, lit by a phone                                                                                   | `6d8c1ed79b57`    |
| A2  | `The challenge.jpg`                                                       | 877×754  | JPEG       | Device mockup                      | Phone on white; home screen with the Bubblr app icon over a mountain wallpaper                                                    | `fbb039eb39a7`    |
| A3  | `Problem statement.jpg`                                                   | 1094×720 | JPEG       | Lifestyle photo                    | Teenage girl on a sofa with a phone; a parent gestures behind her                                                                 | `1ed9652dbf5d`    |
| A4  | `Frame 1686552977.png`                                                    | 540×300  | PNG        | Lifestyle photo                    | Mother and teenage boy looking at a phone together                                                                                | `6273588909b2`    |
| A5  | `clean_bright_image_865x750 1.jpg`                                        | 445×413  | JPEG       | Lifestyle photo                    | Two children on a sofa looking at a phone                                                                                         | `49395cfa8324`    |
| A6  | `Splash and Onboarding - 1.png`                                           | 473×620  | PNG, alpha | Device mockup (2 phones, tilted)   | Splash with the bubblr logo; onboarding "Explore Cool, Engaging Videos" with a child photo                                        | `81de59284e53`    |
| A7  | `Splash and Onboarding - 02.png`                                          | 614×600  | PNG, alpha | Screens (2)                        | "Now let's loop in a grown-up" (guardian email) → "We emailed your grown-up!" (waiting for approval)                              | `68d097473a55`    |
| A8  | `Splash and Onboarding - 03.png`                                          | 317×620  | PNG, alpha | Screen                             | "Choose what your child can explore": interest chips                                                                              | `b2e939cabb7d`    |
| A9  | `Home page - 01.png`                                                      | 413×685  | PNG, alpha | Photo mockup (hand, cut out)       | Home: Creators row, "Lingo Lexi" video post, My Bubblr button, tab bar (Home, Explore, Search, Profile)                           | `a2254238a5eb`    |
| A10 | `Home page - 02.png`                                                      | 837×670  | PNG, alpha | Device mockup (2 phones)           | Creator profile "Miss Albert" video grid; "Niko & Jay" profile details (Followers, Total videos, On Bubblr since, Content review) | `84c00e82c496`    |
| A11 | `Home page - 03.png`                                                      | 524×670  | PNG, alpha | Screens (2)                        | Full-screen video posts (Betty Sora; Niko & Jay)                                                                                  | `40c03415226b`    |
| A12 | `Explore page - 01.png`                                                   | 540×670  | PNG, alpha | Device mockup (tilted)             | Explore: "Bubbling spaces" (STEM Explorers joined, Art Buds join), Culture Quest post                                             | `cd3a1018dfd5`    |
| A13 | `Explore page - 02.png`                                                   | 1006×650 | PNG, alpha | Screens (3)                        | Space pages: STEM Explorers, Culture Quest, Art Buds (banner, members, For you / Events)                                          | `8fa2fffb1229`    |
| A14 | `Explore page - 03.png`                                                   | 705×650  | PNG, alpha | Screens (2)                        | STEM Explorers Events tab (rocket event); "Rocket Build Hour" live screen with a fixed reaction grid                              | `b08c805acf38`    |
| A15 | `Profile.png`                                                             | 317×620  | PNG, alpha | Screen                             | Child profile "Destiny Popoola": counts and saved grid, tab bar                                                                   | `6540d2c0531b`    |
| A16 | `Free mockup of female hand holding iPhone 14 Pro (Mockuuups Studio).jpg` | 469×617  | JPEG       | Photo mockup (template)            | Parental Control settings: screen-time limit, strict content filter, approve new spaces, Bubble Pattern Lock                      | `193b951621cc`    |
| A17 | `Frame 2147239888.png`                                                    | 1114×740 | PNG        | Photo mockup · Showcase            | Hand holding a phone: video post with the fixed reaction grid                                                                     | `42f8fd9c62a7`    |
| A18 | `Free iPhone 14 Pro on a Plane Mockup (Mockuuups Studio).jpg`             | 1094×720 | JPEG       | Photo mockup (template) · Showcase | Passenger on a plane; phone shows a list of spaces with Join buttons                                                              | `3cde7a396d82`    |

The three file names "Hero and lifestyle photographs", "The challenge" and "Problem
statement" appear to be the owner's own section labels and are used as strong placement
hints.

### 2. Recommended placement for the opening and all eight sections

Every section keeps its original heading and copy. A section without a matching file keeps
a labelled placeholder for the missing visual (listed in part 3); no stand-in is made.

| Section                                    | Recommended images (in order)                                                                             | Why                                                                                                   |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Opening (title, description, meta)         | **A1** hero, full width                                                                                   | Named "Hero and lifestyle photographs"; matches the hero in the original screenshot (child on a sofa) |
| Challenge / Solution (overview band)       | **A2** beside the Challenge copy                                                                          | Named "The challenge"; matches the single phone mockup second in the original screenshot              |
| 01 Context                                 | **A6** splash and onboarding                                                                              | Introduces the product a child meets first                                                            |
| 02 Research                                | **A3** with **A4** as a smaller companion; research board missing                                         | A3 is named "Problem statement"; both show the child-and-parent tension the section describes         |
| 03 Strategy (bubbles, not feeds)           | **A12**, then **A13** (three spaces); bubble model diagram missing                                        | Spaces are the visible form of the bubble model                                                       |
| 04 Two apps, one system                    | **A7** (loop in a grown-up) and **A16** (Parental Control); sitemap and flows missing                     | The guardian side: approval request and the guardian's controls                                       |
| 05 Interaction                             | **A9** (home), **A11** (posts), **A14** (event, reaction grid)                                            | Posting and responding; A14 shows the fixed reactions the copy describes                              |
| 06 Visual identity                         | **A8** and **A15** (colour, large type, rounded chips); **A5** lifestyle; logo and palette sheets missing | Screens that show the visual language most clearly                                                    |
| 07 Design system                           | **A10** (two profiles built from shared components); component library and tokens missing                 | Shared primitives in use; the actual system sheets are not in the collection                          |
| 08 Validation (Tested with both audiences) | **A17**; results kept, marked unverified                                                                  | Product in use in a real setting                                                                      |
| Closing showcase (before Next project)     | **A18** full width                                                                                        | Matches the plane photo late in the original screenshot                                               |

Every one of the 18 files is placed exactly once.

### 3. Missing visuals

| Missing visual                                                       | Section | Seen in the original?                                   |
| -------------------------------------------------------------------- | ------- | ------------------------------------------------------- |
| Research synthesis board / user quotes (grid of five research cards) | 02      | Yes (screenshot)                                        |
| Bubble model diagram (post scoped to a circle)                       | 03      | Planned slot only                                       |
| Sitemap                                                              | 04      | Planned slot only                                       |
| User flows, kid app and guardian app                                 | 04      | Planned slot only                                       |
| Post creation flow as three sequential screens                       | 05      | Planned slot; A9/A11 show posts but not the create flow |
| Logo and wordmark (standalone)                                       | 06      | The wordmark appears only inside A6 and A9              |
| Colour palette and type scale ("Aa" sheet)                           | 06      | Yes (screenshot)                                        |
| Component library                                                    | 07      | Planned slot only                                       |
| Design tokens sheet                                                  | 07      | Planned slot only                                       |
| Feature cards with notes beside phone screens                        | 08      | Yes (screenshot)                                        |
| Guardian dashboard screens (Approvals, Activity)                     | 04      | Described in copy; only A16 settings supplied           |

### 4. Images that need higher-resolution versions

The page is designed for screens up to about 1440px wide at 2× density, so a full-width
image wants about 2400–2880px across; an image in a half-width column wants about
1400px; a single phone at its natural size wants about 800px tall.

| File                      | Supplied   | Planned use         | Needed (approx.)           | Priority |
| ------------------------- | ---------- | ------------------- | -------------------------- | -------- |
| A1 Hero and lifestyle     | 1094×720   | Full-width hero     | 2880 px wide               | **High** |
| A18 Plane mockup          | 1094×720   | Full-width close    | 2880 px wide               | **High** |
| A17 Frame 2147239888      | 1114×740   | Wide showcase       | 2400 px wide               | **High** |
| A13 Explore page - 02     | 1006×650   | Wide, three screens | 2400 px wide               | **High** |
| A4 Frame 1686552977       | 540×300    | Companion image     | 1200 px wide               | **High** |
| A5 clean_bright           | 445×413    | Half column         | 1400 px wide               | **High** |
| A8 Splash 03, A15 Profile | 317×620    | Single phone        | 2× export (634×1240) or 3× | **High** |
| A16 Female hand           | 469×617    | Half column         | 2× export                  | Medium   |
| A9 Home page - 01         | 413×685    | Half column         | 2× export                  | Medium   |
| A6, A7, A11, A12, A14     | 473–705 px | Half column         | 2× export                  | Medium   |
| A3 Problem statement      | 1094×720   | Half column         | 1400 px wide               | Medium   |
| A2 The challenge          | 877×754    | Half column         | 1400 px wide               | Low      |
| A10 Home page - 02        | 837×670    | Half column         | 2× export                  | Low      |

The PNGs were exported from Figma at 1×; re-exporting the same frames at 2× (or 3×) from
Figma fixes all of them in one step. The JPEG photos need their original files.

### 5. Licensing and ownership confirmation

| Item                                                                                              | Files                                | Question for the owner                                                                                 |
| ------------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Lifestyle photographs                                                                             | A1, A3, A4, A5                       | Source and licence (own shoot, stock with licence, other). Not assumed to be AI-generated.             |
| Mockuuups Studio templates (named in the file)                                                    | A16, A18                             | Mockuuups free-licence terms and any attribution requirement                                           |
| Photo-based mockups with no source named                                                          | A17, A9, A2                          | Source of the base photograph or mockup template                                                       |
| People inside the product screens (creator avatars, video stills, profile grid, onboarding child) | A6, A9, A10, A11, A12, A13, A15, A17 | Source and licence of these photos, and consent where a child's image is shown                         |
| Real-looking email address `mrspopoolagrace@gmail.com`                                            | A7                                   | Is it real? If so, it should be blurred in a new export before publishing; the source file stays as is |
| Named people: "Destiny Popoola", "Miss Albert", "Niko & Jay", "Betty Sora", "Lingo Lexi"          | A10, A11, A15, A9                    | Are these fictional personas?                                                                          |

### 6. Differences between the screens and the written copy (to confirm, nothing changed)

- **Product model.** The copy describes private, invite-only bubbles (family, class, best
  friends) and the tabs Bubbles, Create, Me. The screens show public-facing creators,
  joinable interest "spaces" with thousands of members (STEM Explorers 5k, Art Buds 75k),
  video posts and the tabs Home, Explore, Search, Profile. The copy may describe an earlier
  concept; the owner should say which version the case study tells.
- **Age range.** Copy: 7 to 12. Parental Control screen (A16): "ages 8–12".
- **A16 label.** Two toggles are labelled "Daily Screen time limit"; the second's
  description concerns live events. Possibly a design-file slip; noted only.
- **Wordmark.** The screens set the name in lower case, "bubblr"; the copy uses "Bubblr".

### 7. Proposed visual sequence (for approval; not implemented)

1. **Opening.** Oversized "Bubblr" heading, original short description, meta row
   (disciplines; year, category and team hidden until confirmed). Below it, **A1** full
   width.
2. **Overview band.** Challenge, Solution, Outcome copy (outcome marked for confirmation);
   **A2** beside the Challenge.
3. **01 Context.** Text left, **A6** right.
4. **02 Research.** **A3** wide, **A4** inset; the four research points as refined cards;
   placeholder for the research board.
5. **03 Strategy.** Text right, **A12** left; **A13** full width beneath.
6. **04 Two apps, one system.** **A7** and **A16** side by side; the three structure
   points; placeholders for sitemap and flows.
7. **05 Interaction.** Three-image row: **A9**, **A11**, **A14**.
8. **06 Visual identity.** **A8** and **A15** together, **A5** beside the four points;
   placeholder for logo and palette sheets.
9. **07 Design system.** **A10** with the copy; placeholder for the component library and
   tokens.
10. **08 Validation, "Tested with both audiences".** **A17** wide; results kept, visibly
    marked unverified until confirmed.
11. **Closing showcase.** **A18** full width, then Next project: MSC.

Layouts alternate text-left / text-right, images keep their full frame and aspect ratio
(no cropping of interface detail), and transparent device mockups sit directly on the dark
background. A contact sheet of this sequence accompanies the review.

## Next step

The owner reviews parts 1–7 and answers the open questions (copy versus screens,
ownership, higher-resolution exports, missing visuals). Only after approval of the sequence
does implementation begin.

## Implementation (owner direction: the supplied screens are the final product)

Implemented on `portfolio-redesign` as Bubblr's own layout
(`app/components/case-study/bubblr/BubblrCaseStudy.tsx`, content in
`app/content/case-studies/bubblr.ts`). The shared case-study components, the other case
studies and the shared pages are unchanged; the case-study route only chooses the Bubblr
view for `/projects/bubblr`.

### Images

- All 18 originals are used once each, as WebP copies at their own pixel size
  (`scripts/bubblr_presentation.py`, output in `app/assets/images/bubblr-presentation/`). The
  originals are untouched.
- Final placement: opening A1 · overview A2 · 01 A6 · 02 A3, A4 · 03 A12 · 04 A7, A8, A16 ·
  05 A9, A11, A14, A10 · 06 A15, A5 · 07 A13 · 08 A17 · closing A18. (A8 moved to 04 because
  it is the grown-up's step; A10 moved to 05 because it shows the creator profiles.)
- Missing visuals are omitted: no placeholder frames.
- `splash-onboarding-2.webp` (presentation export only): the email address typed into the
  guardian field is removed in both phones by filling the text with the field's own colour.
- Images are never shown wider than their pixel width, so nothing is enlarged. On high-density
  screens they still look softer than they would at 2×; the higher-resolution list above still
  applies.
- `Hero and lifestyle photographs.jpg` has a thin light strip along part of its top edge
  (source file); visible at the top right of the opening image.

### Age range

8 to 12, taken from two final screens: Parental Control ("Hide anything not made for ages
8–12") and the creator profile ("Content review: Approved for ages 8–12"). Replaces the
earlier copy's 7 to 12.

### Copy revised for the final product

| Place              | Change                                                                                                                                                                                                                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Summary            | "bubbles instead of feeds" → "creators, interest-based spaces and live events made for them" (screens: Home creators, Explore spaces, live event)                                                                                                                                                                                                        |
| Description        | Private-bubble sentence → creators reviewed for their age, spaces such as STEM Explorers and Art Buds, live events                                                                                                                                                                                                                                       |
| Challenge          | Unchanged                                                                                                                                                                                                                                                                                                                                                |
| Solution           | Bubble model, guardian approval of friend requests, pre-moderated replies → creators approved for 8–12, spaces, email approval at sign-up, interest choice, Parental Control behind a passcode, fixed reactions                                                                                                                                          |
| 01 Context         | "7 to 12", "photos, drawings and small moments" → "8 to 12", videos from creators, spaces, live events; "a seven-year-old" → "a child". Rest verbatim                                                                                                                                                                                                    |
| 02 Research        | Verbatim, including the four research points                                                                                                                                                                                                                                                                                                             |
| 03 Strategy        | Title "Bubbles instead of feeds" → "Creators and spaces, chosen for their age"; text describes Home creators, Explore spaces (For you, Events), "Approved for ages 8–12", approval before joining a new space                                                                                                                                            |
| 04 IA              | Title "Two apps, one system" → "One app, two audiences"; Bubbles/Create/Me → Home/Explore/Search/Profile; guardian app → grown-up steps in the same app (email approval, interest choice, Parental Control). Cards rewritten from the screens; "Shared primitives" card dropped (old components)                                                         |
| 05 Interaction     | Title "Three taps to share, zero dead ends" → "Reactions instead of free text"; kept "comments are replaced by a fixed set of reactions… removes the free-text risk without removing the feeling of a response"; dropped the three-tap posting flow, pre-moderated replies and friend requests (not in the final screens); added creator profile details |
| 06 Visual identity | Title kept. Text rewritten from the screens (rounded forms, dark interface, one gradient for primary actions, icon and banner per space, plain friendly copy). Dropped: per-bubble colour coding and "minimum 48px touch targets" (not verifiable from the screens)                                                                                      |
| 07 Design system   | Verbatim                                                                                                                                                                                                                                                                                                                                                 |
| 08 Validation      | Title kept. All original results kept verbatim under "Awaiting confirmation" (some describe the earlier bubble concept); "Verified findings" shows none until confirmed. The metrics row (3 taps, 7–12, 2 audiences, 1 design system) is not shown                                                                                                       |

### Still open for the owner

- Which validation results, if any, are verified for the final product (those mentioning
  bubble colour and bubble creation describe the earlier concept).
- Research point "Kids don't want followers…" sits beside creator profiles that show follower
  counts; kept verbatim as research.
- Ownership and licensing questions above (photos, Mockuuups templates, people in screens).
- Higher-resolution exports.
- Team, year and category (still hidden).

## Approved artwork (owner, latest direction)

`TV - 1(1).webp` (1280×1024, sha256 `cbba1934d703…`), supplied in the chat as the approved
Bubblr artwork, is stored unchanged in `app/assets/images/bubblr/` and used directly, with no
re-encoding (the built file is byte-identical):

- **FlexCarousel card** (homepage Selected work and the Projects page). It replaces the
  text-led Bubblr cover, which the renderer no longer makes. The card takes the image's own
  5:4 proportions. Note: the React Bits component as supplied draws every card image about
  8% larger than the card, for its movement effect, so roughly 4% of each edge sits outside
  the card while it moves. The component source must not be edited; see the report for the
  options.
- **Non-WebGL fallback cover:** shown whole (`object-contain` on the artwork's own dark
  blue), never zoomed.
- **Case-study opening:** directly under the "Bubblr" title, whole, at no more than its
  pixel width. `Hero and lifestyle photographs.jpg` moves to the overview, so all 18
  original assets are still used.

## Comparison with the original case study (owner's Image 3)

The owner named the original Bubblr page (a 288 × 2000 px screenshot) as the single source
of truth for copy, sequence and image placement. Its **layout, sequence and images can be
read; its text cannot** (body text is about 3 px tall). No readable copy of that page exists
in the repository or its history: the legacy `src/data/projects.ts` copy, used so far, is a
different, earlier text.

### Original sequence, as visible in Image 3

| #   | Original section (label as far as visible) | Content visible                                                                                                              | Original image                                              | Current page                                                                             |
| --- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 1   | Opening: "bubblr" (lower case)             | About 5 lines of description, a white pill button, a small link at the right                                                 | `Hero and lifestyle photographs.jpg`                        | "Bubblr" title, revised summary, approved artwork; lifestyle photo moved to the overview |
| 2   | Details row                                | 4 label/value pairs                                                                                                          | —                                                           | 3 facts (Platform, Audience, Disciplines); values differ                                 |
| 3   | The challenge                              | 2 lines of text                                                                                                              | `The challenge.jpg` (shown on a dark panel)                 | Challenge text from legacy copy, image on its white background                           |
| 4   | Problem statement (probable)               | About 4 lines of text                                                                                                        | `Problem statement.jpg`                                     | Image used in 02 Research; no problem-statement section                                  |
| 5   | Research (probable)                        | About 4 lines of text, then **5 cards** (2 × 2 and one wide), each a title and about 4 bullet points                         | —                                                           | 4 one-line research points from legacy copy; the 5 cards are missing                     |
| 6   | Visual identity / typography and colour    | A sub-heading, an **"Aa" type specimen** card (font name, weights), a text card, **9 colour swatches** with names, a caption | — (built in the page, not an image)                         | Missing                                                                                  |
| 7   | Splash and onboarding (probable)           | 2 lines of text; image on a panel with a small tag                                                                           | `Splash and Onboarding - 1.png`                             | Image used in 01 Context                                                                 |
| 8   | Home page (probable)                       | 3 lines of text; image on a panel with a tag                                                                                 | `Home page - 01.png`                                        | Image used in 05 Interaction                                                             |
| 9   | —                                          | Full-width photo                                                                                                             | Plane mockup                                                | Used as the closing image                                                                |
| 10  | Explore page (probable)                    | 3 lines of text; image on a panel with a tag                                                                                 | `Explore page - 01.png`                                     | Image used in 03 Strategy                                                                |
| 11  | —                                          | Full-width photo                                                                                                             | `Frame 2147239888.png`                                      | Used in 08 Validation                                                                    |
| 12  | Profile (probable)                         | 2 lines of text; screen on a panel (left) beside **two headed text blocks** (right)                                          | `Profile.png`                                               | Image used in 06 Visual identity; the two text blocks are missing                        |
| 13  | Parental control (probable)                | A heading and text with a photo (left); parental-control mockup on a panel (right)                                           | `Frame 1686552977.png`, female-hand Parental Control mockup | Photo used in 02 Research, mockup in 04                                                  |
| 14  | Closing statement / outcome (probable)     | A 2-line statement mentioning ages 8–12, a card with **4 icon features** (title and 2 lines each), a photo                   | `clean_bright_image_865x750 1.jpg`                          | Photo used in 06; statement and 4 features missing                                       |
| 15  | Next project: MSC                          | —                                                                                                                            | —                                                           | Present                                                                                  |

Not in the original page: `Explore page - 02/03`, `Home page - 02/03`, `Splash and Onboarding -
02/03` (supplied later), the eight numbered chapters and their legacy copy (Context, Research,
Strategy, IA, Interaction, Visual identity, Design system, Validation) and the "Tested with
both audiences" section.

### Blocker

The original wording of sections 1–14 (titles, paragraphs, card text, swatch names and
values, feature names) is needed to reproduce the content faithfully. It cannot be read
from the screenshot and must not be guessed. Needed from the owner: the text itself, a
full-resolution screenshot, or a link to the original page.

## Rebuilt in the original sequence (owner decisions, December 2026)

Owner decisions: remove the standalone "Tested with both audiences" section; keep the six later
screens inside the sections they illustrate (no new sections); Image 3 stays the source of
structure and copy; never guess missing copy, flag it.

### Section, image and copy source

| #   | Section (as on the page) | Images                                                                          | Copy used                                                     |
| --- | ------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Opening ("bubblr")       | Approved artwork (owner instruction), then `Hero and lifestyle photographs.jpg` | Legacy description                                            |
| 2   | Details row              | —                                                                               | Existing 3 facts                                              |
| 3   | The challenge            | `The challenge.jpg`                                                             | Legacy "challenge"                                            |
| 4   | Problem statement        | `Problem statement.jpg`                                                         | Legacy "Context" paragraph                                    |
| 5   | Research                 | —                                                                               | Legacy research paragraph and its 4 points                    |
| 6   | Typography and colour    | —                                                                               | Legacy "Visual identity" paragraph and points                 |
| 7   | Splash and onboarding    | `Splash and Onboarding - 1`, plus `- 02`, `- 03` (supplementary)                | Sign-up sentences from the legacy IA paragraph                |
| 8   | Home page                | `Home page - 01`, plus `- 03`, `- 02` (supplementary)                           | Legacy Strategy / Interaction sentences about Home and videos |
| 9   | Full-width photo         | Plane mockup                                                                    | —                                                             |
| 10  | Explore page             | `Explore page - 01`, plus `- 02`, `- 03` (supplementary)                        | Legacy Strategy sentences about Explore and spaces            |
| 11  | Full-width photo         | `Frame 2147239888.png`                                                          | —                                                             |
| 12  | Profile                  | `Profile.png`                                                                   | None (see below)                                              |
| 13  | Parental control         | `Frame 1686552977.png`, female-hand Parental Control mockup                     | Parental Control settings as shown in the screen              |
| 14  | Closing statement        | `clean_bright_image_865x750 1.jpg`                                              | Existing summary (mentions 8–12) and legacy "solution"        |
| 15  | Next project: MSC        | —                                                                               | Unchanged                                                     |

Removed: the eight numbered chapters, their legacy titles and index, the "Tested with both
audiences" section and its unverified results, and the legacy "Design system" paragraph (no
matching section in Image 3; it also claimed an unverified outcome).

Section labels "Problem statement", "Splash and onboarding", "Home page", "Explore page",
"Profile" and "The challenge" follow the owner's file names; "Research" and "Typography and
colour" describe what the original section shows. All labels are provisional until the original
wording is supplied.

### Unrecoverable original copy

Left out rather than written from scratch. Needed from the owner to complete the page:

- Opening: the original description wording, the white pill button (label and link) and the small
  link at the right.
- Details row: all four original labels and values (the page shows three existing facts).
- The wording of every section paragraph (sections 3–8, 10, 12–14); the copy shown is the legacy
  text listed above.
- Research: the five cards (titles and bullet points).
- Typography and colour: the sub-heading, typeface name and weights for the "Aa" specimen, the
  text card, the nine swatch names and values, and the caption.
- Profile: the intro lines and the two headed text blocks.
- Parental control: the original heading and paragraph.
- Closing: the original statement, the four features (icons, titles, descriptions) and the
  section label.

## Rebuilt from the original AppDeploy page (December 2026)

The owner's screenshots of the original Bubblr page replace "Image 3" as the source of truth.
Every section, label, paragraph, card, colour value and the next-project link are reproduced
verbatim; the earlier sections (The challenge, Research, Typography and colour, Parental control,
Closing statement) and their copy are gone.

The original page's own exports were recovered from its source (the AppDeploy page) into
`app/assets/images/bubblr/original-page/`, unmodified. Web copies are made by
`scripts/bubblr_presentation.py`; the guardian email is covered in two onboarding screens.

| Original section         | Image(s), in order                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Overview                 | hero-lifestyle (framed 16:9, as in the original); View prototype links to the original Figma prototype                                                       |
| Brand Design             | brand-design-phone (original transparent export) on a dark panel                                                                                             |
| Problem Statement        | problem-statement                                                                                                                                            |
| Target Audience          | four cards in two columns, then Needs on its own (no image)                                                                                                  |
| Design System            | Baloo 2 specimen set in Baloo 2 (self-hosted, OFL) and nine swatches                                                                                         |
| Splash and Onboarding    | album 01–04: splash-onboarding-1; name entry + grown-up email + waiting for approval; choose what to explore; bubble pattern login                           |
| Home page                | album 01–03 (advances by itself, as in the original): creators feed; Miss Albert + Niko & Jay profiles; Betty Sora + Niko & Jay reels; then spaces-on-the-go |
| Explore page             | album 01–03: bubbling spaces; STEM Explorers + Culture Quest + Art Buds; live events + Rocket Build Hour; then live-reactions                                |
| Profile                  | profile; parent-and-child; parental-control-hand (original transparent export) on a dark panel                                                               |
| bubblr Impact & Solution | four cards with the original emoji; children-on-sofa framed 4:5, as in the original                                                                          |

Each album slide shows its own original caption in place of the section paragraph, as the
original does. Alt texts are the original page's.

Resolved (December 2026): the fourth onboarding image (bubble pattern login), the View prototype
destination, the dark-panel exports and the Baloo 2 specimen all came from the original page's
source. The hero's 3 px light strip is trimmed in the web copy only (the original file is
unchanged).

Notes:

- The original page swaps the Parental Control hand for the parent-and-child photo at runtime
  (`bubblr-parental-control-image-1.png`), which would show that photo twice. The owner's
  screenshots show the hand, so the hand is used.
- Earlier web copies no longer shown on the page (splash-onboarding-2/-3, home-1..3, explore-1..3,
  the-challenge, parental-control) are left in place; they can be removed once approved.
- **MSC year.** Shown as 2026 on Bubblr's next-project link only, as on the original page; MSC's
  own year stays unconfirmed elsewhere.
