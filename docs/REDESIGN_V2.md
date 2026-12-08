# SAGE V2 redesign

This pass turns SAGE's 100 simplified lessons from text-answer quizzes into interactive practice scenes, rebuilds the lesson stage around the viewport, simplifies every hub screen, gives the simulated phones a visual refresh, and replaces the completion and real-phone screens. Existing lessons, answers, progress records, routes, simulators, free exploration, native Back and Capacitor packaging are kept.

Baseline: `main` at `ae27561`. Screenshots: `docs/screenshots/before/` (baseline) and `docs/screenshots/after/` (this pass), captured with `npm run screenshots` at 390×844 unless the name says otherwise.

## What changed for the learner

| Before | After |
| --- | --- |
| ![](screenshots/before/home-first-visit.jpg) | ![](screenshots/after/home-first-visit.jpg) |
| A large welcome card pushed two of the three choices below the fold. | A one-line “Safe practice” note; all three choices are visible on every phone size, even 320×568. |
| ![](screenshots/before/lesson-slider.jpg) | ![](screenshots/after/lesson-slider.jpg) |
| Topic, title, goal, step, prompt and hint stacked above a phone mock of text rows (“Drag sun slider down”). The phone often started below the fold. | One instruction and one reason, a scene that fills the remaining space, and a real slider. The sample text grows as you drag. |
| ![](screenshots/before/lesson-incorrect.jpg) | ![](screenshots/after/lesson-incorrect.jpg) |
| A fixed warning sheet covered the practice screen until you pressed Try again. | A short inline note in the dock; the control shakes gently and you can try again at once. Hints escalate on repeated misses. |
| ![](screenshots/before/lesson-complete.jpg) | ![](screenshots/after/lesson-complete.jpg) |
| Mascot, badge, two information cards and a disclaimer before the buttons. | A small celebration, the skill, one sentence to remember, and “Try it on my phone” first — all above the fold. |
| ![](screenshots/before/real-phone-guide.jpg) | ![](screenshots/after/real-phone-guide.jpg) |
| Repeated the practice phone’s fictional people and answers (“Call Ivy Chen · Missed”). | Real-world steps, one action each, with app icons, plus a one-step-at-a-time mode that remembers your place. |

More pairs: `problem-search`, `topic-path`, `learn-topics`, `progress`, `settings`, `home-returning`, `iphone-sim-lesson`, `android-home`, `android-lesson`, `desktop-home`, `desktop-lesson`. New screens with no V1 equivalent: `lesson-brightness`, `lesson-gesture-showme`, `lesson-gesture-done`, `lesson-drag`, `lesson-messaging`, `lesson-correct`, `lesson-choice`, `real-phone-guide-one-step`, `iphone-free-explore`, `small-320-home`, `small-320-lesson`, `large-text-lesson`, `landscape-lesson`, `tablet-lesson`.

## The interactive scene system

Every step of the 100 simplified lessons now has an explicit scene. Interaction design is declared per step; nothing is inferred from punctuation (the old question-mark heuristic is gone).

| Layer | File | Role |
| --- | --- | --- |
| Scene map | `sage-scene-data.js`, `sage-scene-data-2.js` | One entry per original step: the template, its settings, an optional shorter instruction (`ask`) and one-sentence reason (`why`). Actions are referenced by their exact original text. |
| Templates | `sage-scene-templates.js`, `sage-scene-templates-apps.js` | 22 reusable screens: Settings lists (rows, switches, search, tab bars, recents), the phone surface (Home Screen, Lock Screen, App Library, app screens, hardware buttons), Home Screen editing, Messages, calls, keypad, sheets/menus/alerts/share sheets/edit callouts, decisions, sliders, Control Center, Photos (grid, viewer, editor, multi-select), crop and straighten, Camera, Safari (pages, links, tab overview), Maps, wheel pickers, multi-select lists, checklists, Clock, Mail, Calendar, and practice headphones. |
| Kit | `sage-scene-kit.js` | Original glyphs, app icons, avatars and photo art, plus the interaction engine: taps, switches, sliders (pointer and arrow keys), long-press, gesture recognition (edge, direction, pause, double-tap), drag and drop, and the Show me demonstration. |
| Player | `skills-library.js` | The lesson stage, hints, feedback, progress and resume. |
| Styles | `sage-scenes.css`, `sage-scenes-apps.css` | The simplified, original phone styling, sized with container queries so scenes adapt to the space they get. |

How checking stays the same: every control is bound to one of the step’s original actions (`data-act`, `data-hold`, a slider direction, a gesture zone, a drop target, or a picker combination). All of them call the player’s `choose(index)`, which applies the original rule — the chosen action must equal the answer, and typed text must match after the same normalization. A test renders all 306 steps in Node and proves every original action is placed and every answer is a direct control.

Accessibility of gestures: any action reachable only by a swipe, slider, drag or long-press is also offered as a plain button under “Use buttons instead”, so every step works with a keyboard, switch access or a screen reader. Sliders have `role="slider"` and arrow-key support; switches are `role="switch"`; pickers are radio groups.

Coverage: **281 of 306 steps** are performed by direct manipulation; 24 remain multiple choice by design (scam and privacy decisions, reading checks), each beside a realistic situation. The per-lesson table is in [`SCENE_COVERAGE.md`](SCENE_COVERAGE.md) (regenerate with `npm run coverage:scenes`). The old row-list renderer remains only as a safety fallback if scene data were missing; no lesson uses it today.

## Guided learning

- One instruction (5–15 words where possible) and one short reason. The lesson title appears once, small.
- **Hint** shows the original hint. A second miss opens it automatically; a third suggests **Show me**.
- **Show me** highlights the control and animates a finger along the gesture, slider or drag path (a static arrow with reduced motion). It never completes the step, and simplified lessons are always recorded as guided practice.
- The sprout reacts: waving on the first step, teaching, thinking after a miss, demonstrating, celebrating on success.
- Success first shows the consequence in the scene (the screen dims, the switch flips, the message is delivered, the folder forms, Wi‑Fi gets its check mark), then a short message and one Continue button.
- **Read aloud** appears only where the browser offers speech synthesis. It speaks only when tapped and stops on Continue, Exit, hiding the page or leaving.

## Layout changes

- **Lesson stage** (`sage-lesson.css`): a viewport-height grid — compact bar, coaching line, a practice area that takes all remaining space (`minmax(0, 1fr)`, `container-type: size`), and a dock for hints and feedback. The dock is a grid row, so feedback never covers the scene; the old fixed feedback sheet and its scroll-padding workaround are removed.
- Side-by-side layout on wide screens (≥ 900 px) and in phone landscape; compact coaching on short phones; with larger text the page may scroll and the dock stays pinned to the bottom.
- Scenes size themselves to the practice area. Phone frames shrink their height before their width, and container queries compact status bars, call screens, maps, decisions and pickers when space is short.
- **Hub** (`sage-hub.css`): three full-color action tiles with tactile edges; information panels lose their outlines in favor of soft surfaces. Home keeps all three choices above the navigation bar from 320×568 up.
- **Completion** and **guide**: compact, with primary actions above the fold on every phone size tested.

## Hub, Progress and Settings

- **Home**: greeting, optional one-line safety note (dismissed once), a compact Continue card, three choices, then optional extras below.
- **Solve a problem**: same local synonym search; a “Best match” card when the match is strong, three more results, and “Show N more”.
- **Learning path**: connected nodes with dotted links (gold once finished), lesson-specific icons on finished nodes, a pulsing current node, compact unit header with progress. Every lesson stays directly reachable; the All lessons list remains.
- **Progress**: completion ring, “Now learning”, “What you’ve practiced” in plain language (grounded only in finished lessons), compact milestones, topic bars, and finished lessons with “On my phone” links. Lessons with an on-your-own round are counted separately as “done on your own”.
- **Settings**: phone type, larger text, reduce motion, shortcuts, short FAQ, storage note.

## Simulators

`sim-polish.css` (iPhone page) and `android-polish.css` (Android page) are appearance-only layers loaded last: slimmer frames, original wallpapers, consistent icon depth, a frosted dock, calmer in-phone coaching banners, one action blue, lighter separators and sheets. Android keeps round icons, Quick Settings tiles and its punch-hole camera, so it never reads as an iPhone. Behavior in `phone.js`, `android-shell.js` and the app modules is untouched. Focused scenes in the lesson player use the new scene system; the full phones remain for cross-app lessons and free exploration.

## Real-phone practice

`sage-real-steps.js` holds short real-world steps for all 104 iPhone and 11 Android lessons, written for use on a person’s own phone. A test checks that none of them repeat the practice phone’s fictional names, numbers or addresses. The guide offers All steps or One at a time (remembered for the session), keeps its route, and never claims SAGE can see the real phone.

## Compatibility

Unchanged: lesson IDs and answers; routes (`#lesson-N`, `#resume-N`, `#guide-N`, hub hashes, `?practice=`, `?start=`); storage keys (`practice-phone-*`, `sage-practice-device-v1`, `sage-android-progress-v1:*`, `sage-progress-history-v1`, `sage-ui-v1:*`); `SageLessonProgress`, `SageCatalog`, `SageLessonUI` (same `complete` and `guide` signatures, plus optional `lessonId`), simulator interfaces, practice-action events and native Back. New presentation-only state: `sage-ui-v1:guide-mode` and `sage-ui-v1:guide:<device>:<id>` in sessionStorage. All assets are local; no build step, backend or account.

## Tests

`npm test` runs 66 tests: the 34 original contract, catalog and navigation tests; 6 scene tests in Node; and 26 browser tests in headless Chrome over a dependency-free DevTools Protocol harness (`tests/browser/harness.cjs`). Browser tests skip if Chrome or Chromium isn’t found (set `CHROME_PATH`). `npm run test:unit` runs only the fast Node tests.

Browser coverage:
- Every one of the 306 steps at 390×844 and at 320×568: the control for the answer is visible and not clipped, the hint/feedback dock is on screen, the scene doesn’t overlap the dock, and nothing scrolls sideways.
- A 26-step sample at 360×640, 375×812, 430×932, 768×1024, 1440×900, 844×390 and 932×430.
- Larger text, Home at every required size (iPhone and Android, first visit and returning), completion actions on every phone size, and sideways-scroll checks on hub screens and guides.
- Real interactions: slider (both directions), switch, escalating hints, Show me with and without reduced motion, edge swipes, drag to make a folder, typed text checking, time picker, touch and hold, scam decision, keyboard use of gesture alternatives, resume after reload, completion records, legacy checkpoint migration, the real-phone guide, Read aloud availability, problem search, the Android hub/guide/lesson, and switching to Android from Settings.

Result of the final run: **66 passed, 0 failed, 0 skipped** (Node 26, Chrome on macOS).

Not done: no physical iPhone or Android device was used, and the Capacitor builds were not rebuilt in this pass. Lessons were exercised by the automated sweep and the functional tests above, not each one by hand.

## Known limitations and next steps

- Three-finger undo (lesson 90) is practiced with a one-finger swipe, and the screenshot button combination (lesson 50) with presses one after the other; the coaching says so.
- Some compound original actions (for example “Edit → Edit Favorites → Add (+)”) are completed by one control, because the original step checks one choice.
- 205 steps are “tap the real control” in a simplified screen. That is how those tasks work on a phone, but some could become richer multi-step scenes later (for example opening a call screen that then shows the next step).
- Read aloud depends on the device’s speech voices. Android System WebView may expose no voices, in which case the button is hidden.
- The full simulators received a visual refresh only; their in-phone coaching banner still uses its original layout.
- Real-device checks on small phones, notches, and larger system text are still needed before release.
