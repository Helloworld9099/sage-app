# SAGE Practice Phone

SAGE is a friendly, offline technology teacher for people learning to use a smartphone. Learners practice on a pretend iPhone or Google Pixel-style Android phone, so nothing they do changes a real phone. There are 104 iPhone lessons in 10 topics, 108 Android lessons, guided and on-your-own practice, and free exploration.

Lessons are hands-on: learners drag real sliders, flip switches, swipe from the screen edges, drag icons into folders, type messages and touch-and-hold, with hints and a “Show me” demonstration when they’re stuck. Sage, the app's leaf character, introduces each step, points, demonstrates and celebrates. See [docs/REDESIGN_V3.md](docs/REDESIGN_V3.md) for the current design, screenshots, motion recordings and test results ([V2](docs/REDESIGN_V2.md) for the previous pass), and [docs/SCENE_COVERAGE.md](docs/SCENE_COVERAGE.md) for how each lesson step is practiced.

## Website version

Run `npm run preview:web` from the repo root and open **http://127.0.0.1:8000/**. The website opens the same learning path and practice phones as the mobile app. No account or backend is required; progress is stored in the current browser and does not sync with the installed app.

To build deployable static files, run `npm run build:web`. Serve the generated `dist/` folder without moving pages individually. `vercel.json` configures the same build for Vercel. A private repository does not automatically make a hosted site private. Enable hosting access controls before deploying if the preview should remain private.

## Open the local simulator from GitHub

1. In this repository, choose **Code → Download ZIP**, then extract the whole ZIP. You can also clone the repo. The repository is private, so you need GitHub access to download it.
2. Open a terminal in the extracted folder (the one containing this README).
3. Run the command for your computer. The simulator opens in your browser.

| Computer | Command |
| --- | --- |
| Windows | `py -3 practice-phone/run.py` |
| Mac or Linux | `python3 practice-phone/run.py` |

If the browser doesn't open automatically, go to **http://127.0.0.1:8000/**. Keep the terminal open while practicing and press **Ctrl+C** when you're done. If port 8000 is in use, add `--port 8001` to the command and use the URL it prints.

## Finding your way around

SAGE opens straight onto the **learning path**: an illustrated trail of lessons grouped into units, with the next lesson highlighted. Tap any lesson to see its title and **Start** (or **Resume**, or **Practice again**). Nothing is locked; start anywhere. The header shows your practice phone (tap it to switch between iPhone and Android; progress is kept for both), how many lessons you've finished, and **Settings**.

Four tabs sit at the bottom on phones and down the left side on tablets and computers:

- **Learn** — the learning path. Each unit's **List** button shows every lesson as a plain, searchable list with *In progress* and *Done* filters.
- **Help** — describe what's wrong in everyday words, such as “my phone won't ring”, and pick a lesson.
- **Practice** — explore the whole practice phone freely.
- **Progress** — a garden that grows as you finish lessons, unit progress, achievements, and finished lessons with their real-phone steps.

In a lesson, the **X** at the top returns to SAGE and your place is saved. Each step shows one instruction from Sage, a practice screen, and **Hint** and **Show me** below it. Every swipe, drag or slider also has a plain button under **Use buttons instead**. On the full practice phones, **Exit** and **Access options** (iPhone) sit above the phone. Each lesson ends with a short celebration, one idea to remember, **Continue**, and real-world steps to try on your own phone; SAGE never claims your real phone has changed. **Reduce motion** in Settings (or the device's own setting) replaces all animation with still poses.

All you need is Python 3 and a browser. The standalone demo requires no Vercel deployment, account sign-in, API key, or build step. The hosted build supports optional email-code accounts when configured; progress remains local to the browser. The demo runs on your computer and works offline after download. Progress is saved in that browser (or the installed app) only, so use the same browser and port to keep it.

## Tests

With Node.js 22 or newer, run `npm test` from the repository root. It runs the Node tests (native Back, the lesson catalog and problem search, stored-progress compatibility, page contracts, and all 306 lesson scenes) and browser tests in headless Chrome (every lesson step's layout at phone sizes, the learning path and completion at every size, the character's moods and reduced motion, and real drags, swipes, typing and resume). Browser tests skip if Chrome or Chromium isn't installed; set `CHROME_PATH` to use a specific one. `npm run test:unit` runs only the fast Node tests. `npm run screenshots` captures the main screens into `docs/screenshots/after/`, and `node scripts/record-motion.cjs docs/motion` records the motion previews (needs ffmpeg).


## Local iPhone test build

On a Mac with Node.js 22+ and Xcode 26+ (including iOS platform support), open Terminal in the repository root:

```sh
npm install
npm run ios:add
npm run ios:sync
npm run ios:open
```

Run `npm run ios:add` only the first time. After changing the simulator, run `npm run ios:sync` again.

In Xcode, select the App target, enable automatic signing, select your Apple developer team, then select your connected iPhone and Run. A free Personal Team supports temporary device testing; an installable Ad Hoc IPA for remote registered testers requires paid Apple Developer membership and an appropriate distribution profile. To export it, archive for a generic iOS device and use the Organizer's Release Testing distribution option. An IPA is not installable merely by emailing it.

The Android APK GitHub Actions workflow remains on the Android test branch; local iOS packaging does not use Actions. The iOS build must be verified on a Mac and physical iPhone.

## Legal and account information

Settings links to the privacy policy, terms of service, support and account-deletion pages. See `docs/LEGAL_LAUNCH_REVIEW.md` and `web/accounts.md` before enabling public accounts.
