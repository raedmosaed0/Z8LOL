# Z8lol

Personal website for Z8lol, a gaming content creator streaming GTA Roleplay on Kick.

## Features
- Live / Offline status from Kick, with a popup player
- Follower goal progress bar
- Social links and animated marquee
- Smooth scrolling and responsive layout

## Structure
```
├── index.html
├── css/style.css
├── js/
│   ├── config.js          # name, Kick channel, follower goal, topics
│   ├── main.js            # marquee, live status, reveal animations
│   ├── smooth-scroll.js
│   ├── scroll-restore.js
│   └── shortcuts.js
└── assets/                # images
```

## Run locally
Open `index.html` in your browser.

## Deploy on GitHub Pages
1. Upload all files to a repository.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`.

## Built with
HTML, CSS, JavaScript and [Lenis](https://github.com/darkroomengineering/lenis).
