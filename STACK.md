# Portfolio Stack Guide

This document explains the technologies used in the portfolio site and the core concepts you should be comfortable explaining.

---

## 1. Overview

| Layer | Technology | Version (from `package.json`) |
|---|---|---|
| UI library | React | 19.x |
| Build tool / dev server | Vite | 8.x |
| React plugin | @vitejs/plugin-react | 6.x |
| Linter | oxlint | 1.x |
| Styling | Plain CSS (CSS variables, media queries, keyframes) | - |
| Graphics | Inline SVG | - |
| Package manager | npm (Node.js) | Node 24 installed |
| Hosting | Not deployed yet; any static host works (Vercel, Netlify, GitHub Pages) | - |

There is **no backend**. The contact form opens the visitor's email app with a `mailto:` link, so all content lives in the code.

---

## 2. Project structure

```
portfolio/
├── index.html            # Single HTML page; contains <div id="root">
├── package.json          # Dependencies and npm scripts
├── vite.config.js        # Vite configuration (React plugin)
├── public/               # Static files served as-is (favicon, icons)
├── dist/                 # Production build output (created by `npm run build`)
├── scripts/
│   └── export-single.mjs # Copies dist/index.html to ../portfolio.html after each build
└── src/
    ├── main.jsx          # Entry point: mounts <App /> into #root
    ├── App.jsx           # All components and the content data
    ├── App.css           # All component styling
    ├── index.css         # Global styles, colour themes (day/night)
    └── assets/           # Images used by the template (not used by the site now)
```

---

## 3. Commands you must know

```bash
npm install        # install dependencies from package.json (run once, or after cloning)
npm run dev        # start the development server at http://localhost:5173
npm run build      # create an optimised production build in dist/ AND refresh ../portfolio.html
npm run preview    # serve the built dist/ folder locally to test it
npm run lint       # run oxlint to find code problems
```

---

## 3a. Single-file version (maintenance note)

> **Always keep this in mind:** `npm run build` produces two outputs.
> - `portfolio\dist\index.html` is the single-file build, with CSS, JavaScript and the resume PDF inlined.
> - `Claude\portfolio.html` is an automatic copy of that file, made by `scripts\export-single.mjs` after every build.
>
> Do not copy anything over `portfolio\index.html`. That is the source file the build reads, and overwriting it breaks the site.
>
> The copy only happens when you run `npm run build`. Editing code or running `npm run dev` does not update `portfolio.html`.
>
> Keep the folder layout the same. The script expects `portfolio.html` to sit one level above the project folder. If you move the project, update the path in `scripts\export-single.mjs`.
>
> The single file is for offline sharing (email, USB, or showing in person). It can't be found by search, has no link preview, and doesn't update once someone has downloaded it.

Related dependency: `vite-plugin-singlefile` (in `vite.config.js`) is what makes the build a single file. The `assetsInlineLimit` setting inlines the resume PDF.

## 4. React (the most important part)

### 4.1 Components
- A component is a JavaScript function that returns JSX (HTML-like markup).
- In `App.jsx` the page is split into components: `Header`, `Hero`, `About`, `Skills`, `SkillRing`, `SoftSkills`, `Experience`, `Projects`, `ProjectArt`, `Contact`, `App`.
- Components are reusable. `SkillRing` is used twice (Frontend and Backend) with different `title` and `items` props.

### 4.2 Props
Props are the inputs passed to a component:
```jsx
<SkillRing title="Frontend" items={frontendRing} />
```
Inside the component: `function SkillRing({ title, items }) { ... }`.

### 4.3 Data-driven rendering
Content is stored in arrays and objects at the top of `App.jsx` (`profile`, `experience`, `projects`, `education`, `certifications`, `softCards`). Components loop over them with `.map()`:
```jsx
{projects.map((project) => (
  <article key={project.title}>...</article>
))}
```
- **`key`** must be unique among siblings. React uses it to track list items efficiently.
- This means you change the content in one place without touching the layout.

### 4.4 State with `useState`
```jsx
const [form, setForm] = useState({ name: '', email: '', message: '' })
```
- `form` is the current value; `setForm` updates it and re-renders the component.
- The contact form is a **controlled component**: each input's `value` comes from state, and `onChange` updates it.

### 4.5 Side effects with `useEffect`
`useEffect` runs code after rendering. Used for:
- **Theme:** writes `data-theme` on `<html>` and saves the choice to `localStorage`.
- **Scroll reveal and cursor glow:** attaches browser event listeners and an `IntersectionObserver`. The cleanup function (`return () => {...}`) removes them when the component unmounts. This is important to explain.

### 4.6 Custom hooks
- `useTheme()` – manages day/night state and persistence.
- `useInteractive()` – sets up scroll reveal and cursor tracking.
Custom hooks are functions whose names start with `use` and that call other hooks.

### 4.7 Event handling
```jsx
<button onClick={() => setOpen((o) => !o)}>...</button>
<form onSubmit={handleSubmit}>...</form>
```
- `e.preventDefault()` stops the form from reloading the page.
- Using `setOpen((o) => !o)` (a function updater) is the safe way to toggle state based on its previous value.

### 4.8 Conditional rendering
```jsx
{sent && <p className="form-status">Opening your email app…</p>}
{theme === 'light' ? <MoonIcon/> : <SunIcon/>}
```

### 4.9 Inline styles
```jsx
<div style={{ '--i': i }}>   // sets a CSS variable per item for staggered animation
<span style={{ left: `${x}%`, top: `${y}%` }}>   // positions each orbit node
```

### 4.10 Things to be able to say
- What a component, prop, and state are, and how they differ.
- Why `key` is needed in lists.
- Why `useEffect` needs a cleanup function for event listeners.
- The difference between controlled and uncontrolled inputs.

---

## 5. JavaScript features used

- Arrow functions, destructuring (`{ title, items }`), spread (`{ ...form, name: value }`).
- Template literals: `` `mailto:${profile.email}` ``.
- Array methods: `map`, `split`, `join`, `filter` (in helpers).
- `encodeURIComponent` – makes text safe inside a URL for the `mailto:` link.
- `try / catch` around `localStorage` – some browsers block storage, so the site still works.
- `new Date().getFullYear()` – keeps the footer year current.
- `Math.cos` / `Math.sin` – place the orbit nodes around a circle.

---

## 6. CSS (styling)

### 6.1 CSS variables (theme system)
Colours are defined once on `:root` in `index.css` and reused everywhere:
```css
:root { --accent: #4ade80; --bg: #050806; ... }
:root[data-theme='light'] { --bg: #f1faf4; ... }
```
Changing `data-theme` on `<html>` switches the whole site's colours. This is the core of the day/night feature.

### 6.2 Layout
- **Flexbox** – rows and centring (navigation, buttons, timeline heads, contact row).
- **CSS Grid** – two-column About layout, project grid, skill rings, badge grid. `repeat(auto-fit, minmax(250px, 1fr))` creates responsive columns without media queries.
- **`min()` / `clamp()`** – responsive sizes, e.g. `font-size: clamp(44px, 8vw, 80px)`.

### 6.3 Responsive design
- Media queries at `768px`, `900px`, and `520px` change the layout for phones and tablets.
- Below 768px the navigation becomes a hamburger menu (`.nav-toggle`).
- Always set `width: 100%` or `max-width` on images, SVGs, and cards to avoid overflow.

### 6.4 Animations
- `@keyframes` + `animation` – floating shapes, spinning rings, typing effect (`clip-path` with `steps()`), blinking caret.
- `transition` – hover lifts and colour changes.
- `transform` (`translate`, `scale`, `rotate`) is the preferred property for animation because it's GPU-accelerated.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` turns off animations for visitors who request it. Mention this as an accessibility consideration.

### 6.5 Visual techniques
- `linear-gradient` / `radial-gradient` – backgrounds, glows, buttons.
- `background-clip: text` – the gradient name.
- `backdrop-filter: blur()` – frosted sticky header.
- `mask-image` – fading grid and scalloped section edge.
- `box-shadow` with spread – glowing rings and cards.
- `position: sticky` – the header stays at the top.
- `backdrop-filter` and `color-mix()` – modern CSS; supported in current browsers.

---

## 7. SVG (graphics)

- **`viewBox`** defines the coordinate system; the SVG scales to its container width.
- **`<path>`, `<circle>`, `<rect>`, `<text>`** – the shapes used in `ProjectArt` and icons.
- **Class-based colours** (`.art-a`, `.art-b`) use CSS variables, so the illustrations change with the theme.
- **`stroke-dasharray`** – the progress ring in the insurance illustration.
- **`role="img"` and `aria-label`** – accessibility for graphics; use `aria-hidden="true"` for purely decorative ones.

---

## 8. Browser APIs used

| API | Where | What it does |
|---|---|---|
| `IntersectionObserver` | `useInteractive` | Adds `.is-visible` when a section scrolls into view (scroll reveal). |
| `pointermove` event | `useInteractive` | Tracks the mouse for the cursor glow. |
| `localStorage` | `useTheme` | Remembers day or night mode. |
| `window.matchMedia` | `useInteractive` | Detects reduced-motion preference. |
| `window.location.href` | `Contact` | Opens the `mailto:` link. |

---

## 9. Accessibility checklist

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<aside>`.
- Labels for form fields (`<label>` wraps each input).
- `aria-label` on icon-only buttons (theme toggle, menu button).
- `aria-expanded` on the menu button.
- Visible focus outline (`:focus-visible` in `index.css`).
- Reduced-motion support.

---

## 10. Content you should keep up to date

All personal text is in `App.jsx`:
- `profile` – name, role, tagline, about text, email, links, location.
- `experience`, `projects`, `education`, `certifications` – resume content.
- `frontendRing`, `backendRing`, `softCards` – skills.

Placeholders to verify: the project links point to your GitHub profile; replace them with individual repository URLs.

---

## 11. Questions you may be asked

1. **Why React?** Component-based, reusable UI, large ecosystem, and state updates re-render only what changed.
2. **Why Vite instead of Create React App?** Faster dev server (native ES modules) and quicker builds; CRA is no longer recommended.
3. **What does `npm run build` produce?** Static HTML, CSS, and JS in `dist/`, minified and ready to host.
4. **How does the day/night switch work?** A state value is written to `data-theme` on `<html>`; CSS variables change accordingly.
5. **How is the contact form handled without a backend?** It builds a `mailto:` URL with `encodeURIComponent` and opens the email app. For real server-side delivery you would use a form service or a backend API.
6. **How do you keep the site accessible?** Semantic elements, labels, focus styles, and reduced-motion support.
7. **How would you deploy it?** Push to GitHub, connect the repository to Vercel or Netlify, and set the build command to `npm run build` and the output directory to `dist`.
8. **Why is the code split into `App.jsx` and CSS files?** Components handle structure and behaviour; CSS handles presentation. It's simple for a single-page site; for a larger app you would split into one file per component.

---

## 12. Possible next steps

- Replace the drawn project illustrations with real screenshots.
- Add a real contact backend (Formspree, EmailJS, or an API route).
- Add a `README.md` with setup steps for others.
- Add tests (e.g. Vitest + React Testing Library) for the contact form and theme toggle.
- Deploy to Vercel and link the live URL from your resume.
