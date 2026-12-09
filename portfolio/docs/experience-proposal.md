# Homepage experience proposal

**Status:** for the owner's review. Nothing in this document is built yet, except the hero
correction.

**Owner corrections:** the hero shows genuine product screens instead of a portrait, and
Selected work uses the React Bits `FlexCarousel` (see `phase-2-plan.md`). Where this
document describes the hero portrait or the earlier expanding-panel carousel, those
corrections apply instead.

**Principle:** the portfolio demonstrates product design through the quality of its own
experience. Every interaction must do one of four jobs: orient, give feedback, reveal
content or invite the next step. If it does none of these, it is left out.

---

## 1. The signature idea: the arrow's flight

The splash screen ends with the BOW arrow being released as a line of light that opens the
site like a door. **That line does not disappear: it becomes the thread of the whole
visit.**

- **The flight path.**
  - On desktop, a thin vertical line runs down the left edge of the page with six stops:
    About, Skills, Toolkit, Work, Testimonials and Contact. As you scroll, the light travels
    down it, and the stop for the section you are in glows purple and shows its name.
  - Clicking a stop jumps to that section.
  - This is the site's progress indicator and section navigation in one, so visitors
    always know where they are and how much is left.
- **The door reveal.** Images open from a horizontal line, the way the splash opened. This
  includes the portraits and the project panels. One motion, used consistently, becomes part
  of the brand rather than decoration.
- **The arrival.** At the end of the page, the line reaches the Contact section and points
  at your email. The visit begins with the arrow being released and ends with it landing
  on "Let's build it."

On mobile, the flight path becomes:

- a hairline progress bar under the header;
- the current section's name beside the menu button.

Both are lighter, and they don't take up the narrow screen's width.

---

## 2. The visitor journey

| Step | Section           | What the visitor is thinking | What the site does                                                                                            | Transition to the next section                                                                     |
| ---- | ----------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 0    | **Splash**        | "Where am I?"                | The bow draws in and the arrow is released. The door opens onto the hero (2.5s, once per session, skippable). | The light stays on screen and becomes the flight path.                                             |
| 1    | **Hero**          | "Who is this?"               | Your name, role and positioning at full scale, with responsive type.                                          | As you scroll, the hero type eases back and dims. The flight-path light starts down towards About. |
| 2    | **About**         | "How does she think?"        | Your four paragraphs told as a scrolling story, one idea at a time, beside your portrait.                     | The last paragraph hands over to a single line: "Skills & expertise".                              |
| 3    | **Skills**        | "What is she good at?"       | Your six skills shown as an instrument you can play with, not a static list.                                  | The instrument settles and the Toolkit grid assembles beneath it.                                  |
| 4    | **Toolkit**       | "What does she work with?"   | The 18 tools in a discoverable index.                                                                         | The grid recedes and the first project panel opens.                                                |
| 5    | **Selected work** | "Show me."                   | The flex carousel, with previews that describe each case study.                                               | Out of the work, into what people said about it.                                                   |
| 6    | **Testimonials**  | "Can I trust her?"           | Real quotes, unhurried, one at a time.                                                                        | Questions follow naturally after trust.                                                            |
| 7    | **FAQ**           | "Practical questions."       | Clear accordion answers.                                                                                      | The last answer leads into the invitation.                                                         |
| 8    | **Contact**       | "Let's talk."                | The arrow lands. One clear action, with feedback.                                                             | The footer.                                                                                        |

Scrolling is always normal scrolling. Nothing pins the page, steps through slides or
moves sideways. Every effect responds to the visitor's scroll and never takes control of it.

---

## 3. Section by section

### Hero: an opening that reacts

- **Interactive typography.**
  - On desktop, the letters of "Product" respond to the pointer: the closest letters
    become slightly heavier and the rest relax. It uses the display font's variable
    weight, so the shapes stay the font's own.
  - It's a small, immediate demonstration that this interface listens.
  - On touch screens, the same weight passes through the word once, as an entrance,
    instead of following a pointer that isn't there.
- **Entrance.** As the door opens, the lines rise in sequence. The product screens open from the
  centre line (the door reveal) and the figures count up from zero to the values on your
  old site.
- **Invitation.** The "Scroll" cue is the start of the flight path. A slow pulse of light
  runs down it once, showing the eye where to go.

### About: a story you scroll through

- Your portrait stays fixed on the left while your four paragraphs move past on the right.
  The paragraph being read is at full brightness and the others dim, so reading has a
  rhythm and nothing is hidden behind "See more".
- The paragraphs already follow a journey:
  - Product Management origins
  - design as problem solving
  - collaboration
  - curiosity and iteration
- A small marker beside each one shows that step (1 to 4). _I'd like to label the four
  steps with short phrases taken from your own sentences, for example "Understanding
  products". Approve or decline below._
- The Education tab, Download résumé and See process stay as they are.
- On mobile, the portrait sits above the text and each paragraph brightens as it enters.
  Nothing is fixed in place on a small screen.

### Skills: an instrument, not a list

- The six skills become six vertical bars that rise to their levels as the section enters,
  like an equaliser.
- Choosing a skill brightens its bar and shows its name, level word and number large beside
  it, for example **Visual Design / Expert / 92**. You can choose by hovering, tapping, or
  using the arrow keys.
- The data is exactly what your old site showed. It's just presented as something you
  explore.
- For screen readers, the same information is a plain list of meters.

### Toolkit: organised and discoverable

- **Interaction.** The 18 tools stay in the numbered editorial grid, which sits as a
  smaller index beneath a large spotlight. Hovering, focusing or tapping a tool puts its
  name in the spotlight at large scale, with its number.
- **Organisation.** _The old site has no categories. I'd like to propose four filter
  groups, built only from your existing tools:_
  - Design: Figma, FigJam, Sketch, Draw.io, X-Mind, Design System
  - Planning: Jira, Linear, Plane, Notion
  - Communication: Slack, Discord, Zoom, Google Meet, Microsoft Teams, DingTalk
  - Research: Google Forms, UserTesting

  Choosing a filter brings that group forward and dims the rest. _Approve or decline
  below; without it, the grid stays uncategorised._

### Selected work: discovery you can feel

- The flex carousel stays: the active panel is wide and the others are narrow.
- **Desktop.**
  - Drag with momentum, and the track stretches slightly when you reach the first or last
    project, so the ends feel physical.
  - The cursor reads "Drag" on the track and "View" on the active case study.
  - The cover image shifts slightly with the pointer to give it depth.
- **Mobile.** Native swipe with snapping, so it moves like a phone's own gallery.
- **Meaningful previews.**
  - The active case study lists its real chapter names from the case-study page, for
    example MSC's "The challenge · The approach · Key insights · …". A visitor sees the
    story's shape before opening it.
  - Coming-soon projects show only their confirmed name, category, year and badge.
- **Orientation.** The numbered progress steps stay, and the counter turns over like a
  departures board as you move.

### Testimonials: unhurried and real

- Each quote appears line by line as it enters, at reading pace, and never by itself after
  that. Moving to the next one is always the visitor's choice: buttons, swipe on mobile,
  or arrow keys.
- The speaker's photo, name and role reveal last, so the words come before the name.
- The quotes are your original wording, never shortened or edited.

### FAQ: clear feedback

- **Opening.**
  - Answers open smoothly to their full height.
  - The + turns to ×.
  - The open question's number turns purple.
  - Only one answer is open at a time.
- **Links.** Each question gets its own link (for example `/#faq-3`), so you can send
  someone straight to an answer.
- **Accessibility.** Keyboard, touch and screen readers work fully.

### Contact: the arrow lands

- The flight-path light arrives here. "Have an idea? Let's build it." is revealed as the
  line lands, and points at the email.
- **Two actions with clear feedback.**
  - "Start a conversation" opens the visitor's email app.
  - A copy button beside your address copies it and briefly confirms "Copied". This is
    useful when a visitor has no email app set up.

---

## 4. Across the whole site

- **Cursor.** Shows Drag, View, Soon and link states, as already built. Desktop only. It
  never hides the normal cursor.
- **Buttons.**
  - A gentle press response, and the arrows nudge towards their direction.
  - The two hero buttons lean slightly towards the pointer when it is close (desktop only).
- **Header.** It slides away while you read downwards and returns as soon as you scroll up.
  It is always there when you're looking for it.
- **Headlines** rise word by word as they enter. Body text simply fades in, because
  animating paragraphs slows reading.
- **Background continuity.** A soft purple light moves gradually down the page with the
  flight path, so neighbouring sections share light instead of each having its own
  separate glow.

## 5. Usability, accessibility and performance rules

- **Scrolling.** No scroll-jacking, no pinned slideshows, no sideways page movement, and
  no waiting: every piece of content can be read the moment it is reached.
- **Reduced motion.** Every reveal becomes an instant appearance. The interactive type,
  pointer effects and counting are switched off. The flight path still shows where you are
  but doesn't animate.
- **If animations fail,** all the content is still in the page and readable. Hidden starting
  states only apply after the page confirms scripts are running.
- **Touch.**
  - The touch interactions are designed separately: tap to choose, native swipe, and
    nothing that depends on hovering.
  - Tap targets are at least 44px.
- **Keyboard.**
  - Every interactive element can be reached and has a visible focus ring.
  - The skill instrument, toolkit filters and carousel all use the arrow keys.
  - The flight path's stops are real links.
- **Performance.**
  - No animation libraries. Motion is CSS, with small hooks for scroll and pointer.
  - Only transforms and opacity are animated.
  - Where the browser supports it, motion is driven by native scroll-driven animations.
    Other browsers get the same effect through a lightweight fallback.
  - Budget: under 15KB of added JavaScript, and no layout shift.
- **Testing.** Each new interaction gets tests for keyboard use, reduced motion and touch.
  The accessibility checks keep running at phone, tablet and desktop widths.

## 6. What needs your approval

1. The overall concept: the arrow's flight as progress indicator, door reveals and the
   arrow landing at Contact.
2. **About:** the scrolling story in place of "See more", and whether to add short step
   labels drawn from your own sentences.
3. **Skills:** the instrument presentation, with the same six skills, words and numbers.
4. **Toolkit:** the four proposed filter groups, or keep it uncategorised.
5. **Contact:** adding a "copy email" button beside "Start a conversation".
6. **Header:** hides while scrolling down and returns when scrolling up.

Still open from the last review:

- whether the Amaka Obi testimonial is genuine;
- whether the "03 Years / 10+ Projects" figures are current;
- whether the device mockups can be used as project visuals;
- whether the Projects page keeps the circular ring.

## 7. Build order once approved

1. The flight path, door reveals and headline reveals, which every section uses.
2. Hero typography and entrance.
3. The About story.
4. The Skills instrument.
5. The Toolkit spotlight (and filters if approved).
6. Carousel momentum and previews.
7. Testimonial, FAQ and Contact interactions.
8. Header behaviour.
9. A full pass for reduced motion, touch, keyboard and performance.
10. Videos and a preview link for your review.
