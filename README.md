# Ajith M | Portfolio

My personal portfolio website, built with React and Vite. It presents my profile, skills, experience, projects, and contact details, with a day/night theme and a set of interactive visual effects.

## Features

- **Day and night mode:** switches automatically by time of day, remembers the visitor's choice, and has an animated sun/moon toggle.
- **Interactive effects:** cursor glow, scroll-reveal sections, animated hero, a typing code card, and orbiting skill rings.
- **Skills:** frontend and backend rings, plus soft-skill cards.
- **Experience and education:** internships, education, and a grid of certifications.
- **Projects:** illustrated cards that link to the repositories and live site.
- **Contact:** a form that opens the visitor's email app with the message filled in.
- **Resume:** a "Download resume" button, with the PDF bundled into the build.
- **Responsive:** layouts adapt to phones, tablets, and desktops.
- **Reduced motion:** animations switch off for visitors who prefer reduced motion.

## Tech stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/) with `@vitejs/plugin-react`
- [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile), which packs the build into one HTML file
- Plain CSS with custom properties, no CSS framework
- Inline SVG graphics
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Creates the production build in `dist/` and copies the single-file version to `../portfolio.html`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs the linter. |

## Single-file version

`npm run build` produces `dist/index.html`, a complete site in one file with the CSS, JavaScript, and resume PDF included. The build script copies it to `../portfolio.html` (one folder above the project) so it can be emailed or shared on a USB drive. The file works offline, with no server.

If you move the project, update the path in `scripts/export-single.mjs`.

## Customising

All personal content lives in `src/App.jsx`:

- `profile`: name, role, tagline, about text, email, and links.
- `education`, `experience`, `certifications`: resume content.
- `frontendRing`, `backendRing`, `softCards`: skills.
- `projects`: project cards and their links.

Colours and spacing are CSS custom properties in `src/index.css`. Layout and effects are in `src/App.css`.

To replace the resume, overwrite `src/assets/Ajith-M-Resume.pdf` and run `npm run build`.

## Project structure

```
portfolio/
├── index.html              # Page shell, metadata and title
├── scripts/
│   └── export-single.mjs   # Copies the single-file build after each build
├── src/
│   ├── main.jsx            # Entry point
│   ├── App.jsx             # Components and content
│   ├── App.css             # Component styles
│   ├── index.css           # Global styles and themes
│   └── assets/             # Resume PDF and template images
├── public/                 # Static files (favicon)
├── STACK.md                # Notes on the stack and how it's built
└── vite.config.js
```

## Contact

- GitHub: [AjithM323](https://github.com/AjithM323)
- LinkedIn: [ajith-m-409bbb286](https://linkedin.com/in/ajith-m-409bbb286)
- Email: ajithm3223@gmail.com
