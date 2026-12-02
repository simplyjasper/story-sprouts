# Story Sprouts · 故事芽芽

Read-along picture stories in **English and Chinese** for children aged 5–7.

- 40 original illustrated stories (20 English, 20 Chinese), each with two comprehension questions
- Natural recorded narration with **word-by-word highlighting**
- Three reading speeds: Slow, Normal and Fast
- Pinyin above every Chinese character, which can be turned on or off
- Stars and progress for each child, so siblings can share one device
- No sign-up, no ads, no tracking: progress is saved only in the browser on that device

## Use it

Open the site, type your child's name, choose **English** or **中文**, and pick a story.
On a phone or iPad you can "Add to Home Screen" so it opens like an app.

## Host it on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

No build step is needed. It is a static site: `index.html`, `css/`, `js/`, `audio/` and `img/`.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | Page shell, logo and icons |
| `css/app.css` | All styles (light and dark mode) |
| `js/app.js` | App: overview, libraries, story pages, narration player, questions, readers |
| `js/data.js` | Story text, pinyin, questions and narration word timings |
| `js/scenes.js` | Original story illustrations (SVG) |
| `audio/` | Narration: one file per story per speed (`slow`, `normal`, `fast`) |
| `img/` | App icons |

## Copyright

© 2026 Jasper Ang. All rights reserved.
The stories, illustrations, narration recordings and code are original works.
Please don't copy, redistribute or sell them without permission.
