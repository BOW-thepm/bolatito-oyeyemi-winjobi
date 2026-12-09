# Bubblr: content inventory and asset checklist

Status: **inventory only. No implementation until the owner supplies the original assets
and approves the proposed composition.**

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

## Asset checklist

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

## How the assets can reach the project

1. Add the files on `portfolio-redesign` under `portfolio/app/assets/images/bubblr/`.
2. Share a Figma link to the Bubblr file: frames can be exported through the Figma
   connector.
3. Reconnect Google Drive with read permission and name the folder.
4. If the original page is public (for example on Behance), share the link; network access
   to that site needs the owner's approval first.

## Next step after the assets arrive

Map each file to its section in this checklist, then present the proposed visual
composition (section by section) for approval before any implementation.
