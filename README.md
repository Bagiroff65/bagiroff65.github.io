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
| `projects.html` | Projects — save-slot style cards for Project 1, Hour of Code, Robotics, and a bonus project |

## Project Structure

```
bagiroff65.github.io/
├── index.html          # Home page
├── about.html          # About page with battle menu
├── projects.html       # Projects page (save-slot cards)
├── README.md           # This file
├── css/
│   ├── style.css       # Main styles + SOUL theme overrides + save-slot styles
│   └── battle.css      # Battle menu styles
├── js/
│   ├── main.js         # Mobile nav, typewriter, SOUL toggle, Konami Code
│   └── battle.js       # Battle menu interaction + dialogue
└── assets/             # SVG placeholders (avatar, portrait, projects, GitHub icon)
```

## Features

- Responsive navigation bar with mobile toggle
- Footer with GitHub repository link
- Current year auto-updates in footer
- Typewriter effect on homepage hero title
- Gamified battle menu on the About page (+10% bonus candidate)
- SOUL mode color theme switcher with persistence
- Konami Code easter egg
- Save-slot project cards with thumbnail placeholders

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Bagiroff65/bagiroff65.github.io.git
   ```
2. Open `index.html` in your browser — no build step required.
3. Deploy to GitHub Pages:
   - Go to repository Settings → Pages
   - Set source to `main` branch, root folder
   - Your site will be at `https://bagiroff65.github.io`

## Customization

Replace placeholder content with your own:
- **Profile photo:** Replace `assets/placeholder-avatar.svg` and `assets/placeholder-portrait.svg`
- **Project screenshots:** Replace `assets/placeholder-project-01.svg`, `02`, `03` in `projects.html`
- **Bio text:** Edit the text content in `index.html` and `about.html`
- **Project descriptions:** Update the `<p>` tags inside each `.save-slot` in `projects.html`

## License

MIT License