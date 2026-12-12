# bagiroff65.github.io

Personal portfolio website for **Vali Baghirov** — ADA first-year CE student. Built with HTML, CSS, and JavaScript, hosted on GitHub Pages.

## Theme

Undertale-inspired pixel art aesthetic:
- Press Start 2P & VT323 monospace fonts
- Black / yellow / red color palette
- Soul heart (❤) cursors and accents
- Typewriter effect on the hero title
- Interactive battle menu (FIGHT / ACT / ITEM / MERCY) on the About page
- SOUL mode color toggle (Red / Blue / Yellow / Cyan) persisted in localStorage
- Konami Code easter egg: `* You feel determined.`

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Home — hero section, "Now Learning" (Python & C), quick links |
| `about.html` | About — background, interests, stats, interactive battle menu |
| `projects.html` | Projects — Logic Gates, Hour of Code, and Robotics cards with photos and YouTube demo links |

## Project Structure

```
bagiroff65.github.io/
├── index.html          # Home page
├── about.html          # About page with battle menu
├── projects.html       # Projects page with Logic Gates, Hour of Code, and Robotics cards
├── README.md           # This file
├── css/
│   ├── style.css       # Main styles + SOUL theme overrides
│   └── battle.css      # Battle menu styles
├── js/
│   ├── main.js         # Mobile nav, typewriter, SOUL toggle, Konami Code
│   └── battle.js       # Battle menu interaction + dialogue
└── assets/             # Profile photo (pfp.jpg) and project photos (logic-gates.jpg, hour-of-code.jpg, robotics.jpg)
```

## Features

- Responsive navigation bar with mobile toggle
- Footer with GitHub repository link
- Current year auto-updates in footer
- Typewriter effect on homepage hero title
- Gamified battle menu on the About page (+10% bonus candidate)
- SOUL mode color theme switcher with persistence
- Konami Code easter egg: `* You feel determined.`
- Project cards with real photos and YouTube demo links