# SAGE V3 — creative direction, identity and motion

V3 replaces SAGE's dashboard of cards with a learning-first app: it opens straight onto an illustrated path of lessons, has a real character (Sage, a walking leaf) who teaches and reacts, and treats motion as part of the teaching. Every V2 function, lesson, route, storage key and simulator behaviour is kept.

Baseline: branch `redesign-v2` at `2adefe9`. Screenshots: `docs/screenshots/v3-before/` (V2, the starting point) and `docs/screenshots/v3-after/` (this pass), both captured with `scripts/capture-screens.cjs` at 390×844 unless the name says otherwise. Motion recordings: `docs/motion/`.

## Creative direction

Three directions were explored before building:

| Direction | Idea | Verdict |
| --- | --- | --- |
| **Garden Journey** | White space, botanical greens and gold; the path as a garden trail; a leaf character; progress as a garden that grows. Flat geometric illustration with two-tone shading. | **Chosen.** Ties directly to the name (sage, growth), is calm and adult, and suits organic motion (sway, grow, bloom). |
| Pocket Toybox | Thick outlines, primary colours, sticker-like toys, board-game track. | Too busy and too childish for older adults; outlines add noise everywhere. |
| Paper Studio | Off-white paper, cut-paper layers, serif display type, quiet editorial motion. | Elegant but static and low-energy; heavier shadows; less legible at a glance. |

**Shape language:** circles, rounded rectangles and leaf (vesica) shapes; no outlines; light from the upper left, a darker "edge" under or beside each form (the same tactile edge as buttons and lesson nodes); a soft ground shadow; a small palette. **Rule of colour:** surfaces stay white; colour is for actions, learning states, units, illustration and feedback.

| Token | Value | Use |
| --- | --- | --- |
| Leaf | `#58BE42` | progress fills, illustration, Sage |
| Action | `#39962A` / edge `#2A7420` | primary buttons (white large text ≥3:1) |
| Deep green | `#287B32` | green text and links (5.3:1) |
| Sky | `#27A9E5` / deep `#1679B0` | accents / blue text (4.8:1) |
| Gold | `#FFC83D` / ink `#7A4F00` | finished lessons, achievements |
| Charcoal | `#25282B` | text (14.8:1) |
| Unit hues | green, sky, orange, teal, berry, violet | each unit's face (white icons ≥3:1) and edge (text ≥5:1), checked by a test |

**Type:** Fredoka One for headings, buttons, labels and instructions (chunky, rounded, friendly); Nunito Regular for reading text. Both are bundled locally under the SIL Open Font License (`practice-phone/fonts/`, licence in `OFL.txt`) and used unmodified. The practice phones keep a phone's own system font so skills transfer.

## What changed for the learner

| Before (V2) | After (V3) |
| --- | --- |
| ![](screenshots/v3-before/home-first-visit.jpg) | ![](screenshots/v3-after/home-first-visit.jpg) |
| A dashboard: greeting, “What would you like to do?”, a continue card and three big tiles. | The learning path is home. A minimal header, the first unit, and the first lesson marked **Start** with Sage waving beside it. |
| ![](screenshots/v3-before/home-returning.jpg) | ![](screenshots/v3-after/home-returning.jpg) |
| A large Resume card above the tiles. | No separate card: the path opens scrolled to the unfinished lesson, which shows **Resume** and a gold arc of how far along it is. |
| ![](screenshots/v3-before/topic-path.jpg) | ![](screenshots/v3-after/path-popover.jpg) |
| A topic page with a blue hero card and text beside every node. | Tapping a node shows only its title, its state if in progress, and one action. |
| ![](screenshots/v3-before/lesson-slider.jpg) | ![](screenshots/v3-after/lesson-slider.jpg) |
| Lesson title, step count, instruction and reason above a phone mock. | Exit and progress; Sage and one instruction; the scene as the hero, marked **Practice** where a real phone's camera island would be. |
| ![](screenshots/v3-before/lesson-correct.jpg) | ![](screenshots/v3-after/lesson-correct.jpg) |
| A green panel for every correct answer. | The consequence happens in the scene; a burst shaped for the kind of action; a leaf flies into the progress bar; Sage celebrates; a short line and Continue. |
| ![](screenshots/v3-before/lesson-incorrect.jpg) | ![](screenshots/v3-after/lesson-incorrect.jpg) |
| An amber note box. | The control shakes, Sage encourages, one line in warm amber; hints escalate as before. |
| ![](screenshots/v3-before/lesson-complete.jpg) | ![](screenshots/v3-after/lesson-complete.jpg) |
| Sprout, badge, takeaway, four buttons. | Sunburst, a celebrating Sage, one of five celebrations, the unit bar filling up, one sentence, **Continue** first. |
| ![](screenshots/v3-before/problem-search.jpg) | ![](screenshots/v3-after/problem-search.jpg) |
| Results with a goal sentence under each title. | Titles only; the strongest match is larger with one action. |
| ![](screenshots/v3-before/progress.jpg) | ![](screenshots/v3-after/progress.jpg) |
| A ring, milestones grid and topic bars. | A garden that grows one plant per unit, the number of lessons done, unit rows with their artwork, earned medals plus only the next one. |
| ![](screenshots/v3-before/settings.jpg) | ![](screenshots/v3-after/settings.jpg) |
| Cards with a description under each option. | A plain list: phone type, two switches, questions. |
| ![](screenshots/v3-before/iphone-sim-lesson.jpg) | ![](screenshots/v3-after/iphone-sim-lesson.jpg) |
| Beige stage, older controls and wallpaper. | White stage, tactile V3 controls, Sage in the coaching panel, an original dusk-garden wallpaper. |

Other pairs (same names in both folders): `learn-topics` (now the plain lesson list), `real-phone-guide`, `real-phone-guide-one-step`, `lesson-brightness`, `lesson-gesture-showme`, `lesson-gesture-done`, `lesson-drag`, `lesson-messaging`, `lesson-choice` (scam decision), `iphone-free-explore`, `android-home`, `android-lesson`, `small-320-home`, `small-320-lesson`, `large-text-lesson`, `landscape-lesson`, `tablet-lesson`, `desktop-home`, `desktop-lesson`. New: `path-popover`, `explore-tab`.

## Navigation

- **Learn** (default, `#learn`, also `#home` and an empty hash): the path. `#topic-N` and `#basics` still work and scroll to that unit. Each unit's band has a **List** button to `#lessons`, the plain searchable list (the accessible alternative to the path).
- **Help** (`#help`, `#help/<words>`): local synonym search, unchanged logic.
- **Practice** (`#explore`): free exploration of the practice phone.
- **Progress** (`#progress`).
- **Settings**: a gear in the header (bottom of the side rail on wide screens), `#settings`.
- Android system Back steps from any tab to the path; on the path it stays in SAGE.
- Nothing is locked anywhere.

## Sage, the character

A new original character replaces the sprout-in-a-pot: a leaf-shaped body with a curled tip, big eyes, noodle arms and small feet (`sage-mascot.js`, `sage-mascot.css`). It is a rigged SVG — torso, tuft, brows, eyes, pupils, eyelids, mouths, two arms with pivots at the shoulders, props and effects — so each mood is a designed pose plus its own motion. Poses ease between moods with follow-through; motion loops sit on inner groups.

| Mood | Pose and motion | Used when |
| --- | --- | --- |
| idle | breathing squash, blinking, swaying tuft | resting on the path, between reactions |
| welcome | anticipation squash, hop, waving arm with motion lines | first step of a lesson, beside the next lesson |
| teach | head tilt, raised open hand, talking mouth | a new step, opening a hint |
| point | leans and points with a finger, small jabs | Show me on a tap, after a long pause |
| demo | holds a small phone and taps it, ripple on screen | Show me on gestures, the real-phone guide |
| think | looks up, hand on chin, thought dots | a second miss, wrong typing |
| encourage | small hop, double fist-pump, happy eyes | first miss — never shaming |
| celebrate | squash, leap with stretch, land, arms up, sparkles | success, completion |

Sage's eyes follow the pointer on the path and in lessons. On the path, Sage walks (hops) from a just-finished lesson to the next one. With reduced motion every mood keeps its pose and expression without movement.

## Illustration system

`sage-art.js` — all original inline SVG, offline:

- **Eleven unit illustrations**: phone with floating apps (Getting around), magnifier over “Aa” with a sun (easier to use), handset ringing beside a contact card (calls), speech bubbles with typing dots and an envelope (messages), camera with a polaroid (photos), calendar with a circled day and an alarm clock (time), folded map with a bouncing pin (maps), a shield guarding a message (safety), folder of papers and a checklist (files), Wi-Fi, battery and wrench (troubleshooting), a tapped phone with ripples (basics). Each has its own small idle motion (float, ring, blink, bounce, peek, signal pulse).
- **Medals** for achievements (earned gold, next one grey).
- **The progress garden**, drawn from real data: one plant per unit, taller with each finished lesson, blooming when the unit is complete.
- **The practice-phone hero** for the Practice tab.
- **Navigation icons** (leaf, magnifier, phone, medal, gear) in `sage-icons.js`.
- Two **wallpapers** for the full simulators (iPhone dusk garden; a distinct Android leaf design) and the matching focused-scene wallpaper.

Overview sheets: `docs/art/sage-moods.jpg`, `docs/art/illustrations.jpg`.

## Motion system

Tokens in `sage-ui.css` (`--sg-ease`, `--sg-ease-spring`, `--sg-ease-inout`, `--sg-ease-in`; 110/180/260/440 ms) and primitives in `sage-motion.js` (Web Animations API, no dependencies). Every helper returns immediately with the end state when reduced motion is on.

Implemented and visible in the recordings:

- **Opening a lesson:** the node presses, a circle in the unit's colour grows from it to fill the screen, and the lesson page fades in under the same colour.
- **Returning to the path:** the just-finished node flips from the unit colour to gold, the gold trail draws to it, a leaf burst fires, the unit count ticks up, Sage hops to the next lesson, whose node and **Start** tag pop in. It plays once per finished lesson.
- **Path:** breathing halo on the next lesson, bobbing tag, floating unit art (paused when off screen), sticky unit bands, nodes that press down on their edge.
- **Popover** springs out of the node and folds back on close.
- **Tabs:** view transitions (cross-fade with a short rise) where supported; the active nav icon pops.
- **Search:** results stagger in.
- **Dialogs** rise and settle; the backdrop fades.
- **Lessons:** the stage rises in; steps slide on; success bursts are tuned per interaction (ring and stars for taps, leaves for drops and sliders, a streak for swipes, bubbles for sending, sparks for switches); a leaf flies from the control to the progress bar, which fills and shines; the check badge draws itself.
- **In the practice scenes** (`sage-scenes-v3.css`): items lift and wobble while held; dragged icons tilt and follow the finger; the drop target swells; two apps merge into a folder; slider thumbs grow under the finger and spring back on a wrong direction; switches spring; a sent message pops in from the composer; an app icon zooms open; the camera shutter flashes; correct controls get a pulsing green ring, wrong ones a gentle amber shake.
- **Completion:** sunburst rays scale in and turn; one of five celebrations (falling leaves, star burst, confetti, rising bubbles, fireworks) chosen per lesson; the title springs in; the unit bar fills; Sage celebrates, then encourages. A tap on the artwork settles it; Continue is visible from the start.
- **Guide:** steps rise in; one-at-a-time mode slides in the direction you move.
- **Full simulators:** the stage, coaching panel and phone rise in; icons press.

## Visual guidance

**Show me** now uses a drawn hand (with a tap or hold ring at the fingertip) and a marching dotted path for drags and swipes; the target glows; Sage points or demonstrates. It never acts for the learner. After 16 seconds without input, Sage points at the screen and Show me glows. Hints still escalate on repeated misses; independent rounds still hide the answer; every gesture keeps its **Use buttons instead** alternative; with animations off, the hand and path are drawn still.

## Text removed

Greeting and “What would you like to do?”; the safe-practice welcome card; tile subtitles (“Say what’s wrong in your own words”, “Try anything. Nothing is real.”); “Up next”, “Common problems” chips and snapshot on Home; Learn's “N lessons. Start anywhere — nothing is locked.”; unit hero kicker and art card; node meta lines (“Completed”, “4 steps”) under every node; lesson descriptions under search results; the lesson title and step count above every exercise (still read by screen readers); the dock's “Practice phone” chip; settings descriptions under each switch; device-picker descriptions; the encouragement sentence and milestone descriptions on Progress; the completion's “You practiced …” sentence and two extra buttons. Teaching content stays: instructions, the one-line reason, hints, the takeaway, safety lines (“Practice only. Your real phone hasn’t changed.”, “SAGE can’t see or fix your real phone.”, “Not your real phone”).

## Preserved

Every lesson, lesson ID, answer and scene; all 306 scene steps and their checking rule; full iPhone and Android simulators and their behaviour; guided, on-your-own and free practice; Help's search, synonyms, relevance and device-specific results; progress and checkpoint records (`practice-phone-*`, `sage-android-progress-v1:*`, `sage-progress-history-v1`, `sage-practice-device-v1`, `practice-phone-access-v1`); routes and deep links (`#lesson-N`, `#resume-N`, `#guide-N`, `#topic-N`, `#basics`, `#help/…`, `#progress`, `#settings`, `?practice=`, `?start=`, Android `#start-` and `#guide-`); `SageLessonProgress`, `SageCatalog`, `SageLessonUI` (same signatures, plus an optional `unit`); read aloud; native Back; offline operation; Capacitor packaging and app IDs. New presentation-only keys: `sage-ui-v1:seen-done:<device>` (which finished lessons the path has already celebrated) and `sage-ui-v1:launch` (sessionStorage, the colour of the opening transition).

## Accessibility

Nodes are buttons with full labels (“Compare Bold Text. In progress, step 2 of 3.”); titles are visible under every node; each unit is a headed list; the popover is a labelled dialog that takes focus, closes on Escape or when focus leaves, and returns focus to its node. Small text sits only on colours that reach 4.5:1 (unit kickers and List buttons use the darker edge tone). Touch targets stay at least 44 px. Larger text, reduced motion (the app switch or the device setting), keyboard use and screen-reader announcements are kept; the character and all motion have still alternatives.

## Tests

`npm test` now runs 80 tests (44 in Node, 36 in headless Chrome), up from 66. New: `tests/sage-v3.test.cjs` (well-formed artwork, unit colour contrast, the eight moods, licensed local fonts) and `tests/browser/v3.test.cjs` (path as home with a labelled node per lesson and no locks, nav labels and Settings, popover content and focus, the list alternative, the one-time finished-lesson animation, Sage's reactions, distinct poses and no movement with reduced motion, completion order, motion helpers doing nothing under reduced motion, Help titles only, Practice tab). Rewritten for V3: the Home visibility test (the next lesson and the navigation are in view at every size, iPhone and Android, first visit and returning) and the old-checkpoint test (the lesson waits on the path with Resume). Unchanged and passing: the full 306-step layout sweeps at 390×844 and 320×568, the sample at seven other sizes including landscape, larger text, and every interaction test.

Result of the final run: **80 passed, 0 failed, 0 skipped** (Node 26, Chrome on macOS).

## Motion previews

Recorded with `node scripts/record-motion.cjs docs/motion` (headless Chrome screencast at real timing, encoded by ffmpeg; each clip is an MP4 and a small GIF):

1. `01-open-app` — opening SAGE onto the path, Sage waving at the first lesson
2. `02-learning-path` — scrolling the path and opening a lesson's popover
3. `03-start-lesson` — Start: the colour grows from the node into the lesson
4. `04-mascot-show-me` — Sage demonstrates; the hand shows the drag
5. `05-guided-gesture` — Show me, then a real swipe up from the bottom edge
6. `06-direct-manipulation` — touch, hold and drag Notes onto Calendar; the folder forms
7. `07-slider` — dragging the text-size slider; the sample grows; success
8. `08-recover-from-mistake` — a wrong tap, encouragement, then the right one
9. `09-complete-lesson` — the last step and the celebration
10. `10-path-updates` — back on the path: the node turns gold, the trail draws, Sage hops on
11. `11-full-phone` — the full practice iPhone: open Settings, go Home

## Limitations and next steps

- No physical iPhone or Android device was used; the Capacitor projects were not rebuilt. Behaviour was verified in headless Chrome at the sizes above. Safari/WebKit and older Android WebViews should be checked on devices (the design uses `:has()`, `color-mix()`, container queries and view transitions, each with a working fallback).
- The full simulators' apps (Messages, Photos, Settings and so on) received the new stage, coach, wallpaper and press feedback, not a full redesign of each app screen.
- Sage's pointing is directional, not aimed at the exact control; Show me's hand is what marks the target.
- The overshoot easing on “pop” moments and character poses is deliberate; an automated design hook flags it as a style rule, which can be waived if you agree.
- Fredoka One has a single (bold) weight; body text uses Nunito Regular only, so there is no faux bold.
