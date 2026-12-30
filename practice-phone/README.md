# Practice Phone for SAGE

A browser-based practice iPhone and Android phone for learning common phone tasks without changing a real device.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --directory practice-phone
```

Open http://localhost:8000. No build, account, API key, or backend is required.

## Try it

- **Home:** continue a lesson, describe a problem in your own words, start learning, or explore the practice phone.
- **Practice basics:** send a photo with the guide, then on your own, and use the flashlight on the full practice iPhone.
- **Learn:** 104 iPhone lessons in 10 topics (or 108 Android lessons in 10 topics), as a lesson path or a searchable list.

In lessons, the **X** at the top returns to SAGE; on the full practice phones, use **Exit** above the phone. Contacts, photos, messages, calls, and system controls are simulated. This is a standalone SAGE prototype; it does not include the broader SAGE app, personal data, or hosting configuration.

## How the app is organized

There are two design layers:

- **SAGE** (`sage-*.css`, `sage-*.js`): Home, Learn, Solve a problem, Progress, Settings, lesson coaching, feedback, and completion. Styles use `sg-` class names so they never reach the simulated phones.
- **Practice scenes** (`sage-scene-*.js`, `sage-scenes*.css`): the interactive screens in the 100 simplified lessons. `sage-scene-data*.js` maps every original step to a reusable template; `sage-scene-templates*.js` draw Settings, Home Screen, Messages, calls, Camera, Photos, Safari, Maps, pickers and more; `sage-scene-kit.js` holds the original artwork and the interaction engine (taps, switches, sliders, gestures, long-press, drag and drop, Show me). Each control is bound to one of the step's original actions, so checking is unchanged.
- **Practice phones** (`phone.js`, `android-shell.js`, and the app modules): the full iPhone-style and Pixel-style phones for cross-app lessons and free exploration. `sim-polish.css` and `android-polish.css` refresh their appearance only.

| Page | Purpose |
| --- | --- |
| `index.html` | iPhone hub plus the full iPhone simulator. Opens `android.html` when Android is the saved phone type, unless `?device=iphone` or `?practice=` is present. |
| `android.html` | Android hub plus the Pixel-style simulator workbench. |
| `lessons.html` | Player for the 100 simplified iPhone lessons and the real-phone step pages. |

Routes: hub views use `#home`, `#learn`, `#topic-N`, `#basics` (iPhone), `#help` or `#help/<words>`, `#progress`, `#settings`, and on Android `#guide-<id>`. The lesson player keeps `#lesson-N` and `#resume-N` and adds `#guide-N` (N = 1–104). `lessons.html` without a lesson route now opens the iPhone hub (`#learn`, or `#progress` for the old `#progress` link). Full-simulator lessons keep `index.html?practice=<slug>` and `&resume=1`; `index.html?start=photo|photoSolo|flashlight|explore` opens a practice-basics activity directly.

Shared modules:

- `sage-ui.css` — design tokens and components (buttons, cards, progress, dialogs, switches).
- `sage-hub.css`, `sage-app.js` — the hub on both device pages.
- `sage-lesson.css`, `sage-lesson-ui.js` — lesson stage, coaching panel for the full phones, completion screen, and real-phone guide.
- `sage-real-steps.js` — short real-world steps for every lesson, used by the real-phone guide.
- `sage-hub-views.js` — the Progress and Settings screens and the Android real-phone guide (used by `sage-app.js`).
- `sage-catalog.js` — topic metadata, problem search with everyday-word synonyms, and progress summaries. It reads the existing lesson data and progress stores and never writes progress.
- `sage-icons.js` — original line icons, spot illustrations, and the SAGE sprout in several expressions, drawn inline so the app stays offline.
- `sage-access.js` — larger text and reduced motion, shared with the iPhone simulator.

## Saved data

All progress stays in the browser or app on this device. The redesign reads and writes the existing records unchanged: `practice-phone-lesson-progress-v2:*`, `practice-phone-skills-complete-v1`, `practice-phone-active-skill-v1`, `sage-android-progress-v1:*`, `sage-practice-device-v1`, and `practice-phone-access-v1`. New, presentation-only keys are kept separate: `sage-progress-history-v1` (completion times recorded from now on, for "Recently finished"), `sage-ui-v1:*` in localStorage (safety note dismissed, list or path view, practice-basics activities finished), and in sessionStorage `sage-ui-v1:return` (where to return after a lesson) plus `sage-ui-v1:guide-mode` and `sage-ui-v1:guide:<device>:<id>` (the real-phone guide's view and step).

## Future enhancement: gentle reminders

SAGE does not send notifications. Occasional, optional reminders (for example, “Want to try a new skill today?”) would need a native notification plugin, a clear opt-in, and a way to turn them off; they are not part of this offline prototype, and no reminder setting is shown.

### Hey Sage voice shortcut

Tap the microphone in the SAGE header. Choose Speak now or enable Hey Sage and say the wake phrase followed by your request. Choose the suggested lesson to open the existing simulated phone. Listening is opt-in and foreground-only; on browsers the listening window lasts at most one minute. Native builds use the OS speech recognizer, prefer on-device recognition when available, and use a bounded utterance rather than always-on listening. The browser or OS may use network recognition. Text is always available even if voice is unsupported or permission is denied. SAGE does not save audio or transcriptions.
