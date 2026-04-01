# dev-portfolio

A clean, minimal developer portfolio built with React, Vite, and Tailwind CSS v4. Dark mode included. Animations on everything. Designed to be forked and customized.

**[Live Demo](#)** · Built by [Waqas Khalid](https://github.com/waqaskh094)

---

## Stack

| Tool | Version |
|---|---|
| React | 19 |
| Vite | 6 |
| Tailwind CSS | 4 |
| Simple Icons CDN | — |

No UI library. No component framework. Just React and Tailwind.

---

## Features

- Dark / light mode toggle — defaults to dark
- Choreographed header entrance — letter stagger, subtitle scramble decode, contact cascade, status pill spring bounce
- Typewriter animation on the About section
- Accordion expand/collapse on Experience and Projects
- Skill bars animate on scroll into view, click to replay
- Logo chips for skills via Simple Icons CDN — no install needed
- Fully responsive

---

## Getting Started

```bash
git clone https://github.com/waqaskh094/dev-portfolio.git
cd dev-portfolio
npm install
npm run dev
```

Runs at `http://localhost:5173`.

---

## Project Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header.jsx
        ├── About.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Education.jsx
        └── Footer.jsx
```

---

## Customization

Every section is its own isolated component. You only ever touch the data at the top of each file — the layout and animations handle themselves.

### Your name and contacts — `Header.jsx`

```jsx
// Change the name string
"Waqas Khalid".split("").forEach(...)

// Update the CONTACTS array
const CONTACTS = [
  { label: "your@email.com", href: "mailto:your@email.com" },
  { label: "github.com/you", href: "https://github.com/you" },
  { label: "linkedin.com/in/you", href: "https://linkedin.com/in/you" },
  { label: "yourportfolio.com", href: "https://yourportfolio.com" },
];

// Update the subtitle string in the SUBTITLE constant
const SUBTITLE = "Software Engineer · Full-Stack · Your Location";
```

### About text — `About.jsx`

```jsx
const segments = [
  { text: "Your intro text here ", bold: false },
  { text: "bold phrase", bold: true },
  { text: " rest of sentence.", bold: false },
  // add as many segments as you need
];
```

Each object is either plain text or bold. The typewriter runs through them in order.

### Experience — `Experience.jsx`

```jsx
const experiences = [
  {
    role: "Your Role",
    type: null,           // or "Freelance", "Contract", etc.
    company: "Company Name · City",
    badge: "Full-time",   // or null
    date: "Jan 2024 – Present",
    bullets: [
      <>Plain bullet</>,
      <>Bullet with <strong ...>bold word</strong></>,
    ],
  },
];
```

### Projects — `Projects.jsx`

```jsx
const projects = [
  {
    name: "Project Name",
    tags: ["React", "Node.js"],
    description: "What it does and why it matters.",
    links: [
      { label: "↗ Live", href: "https://..." },
      { label: "⌥ GitHub", href: "https://github.com/..." },
    ],
  },
];
```

### Skills — `Skills.jsx`

```jsx
const groups = [
  {
    label: "Frontend",
    skills: [
      { name: "React", icon: "react" },       // icon = Simple Icons slug
      { name: "REST APIs", icon: null },       // null = text chip, no logo
    ],
  },
  {
    label: "Expanding",
    skills: [...],
    muted: true,   // muted: true = lower opacity, signals "in progress"
  },
];
```

Icon slugs come from [simpleicons.org](https://simpleicons.org) — search for your tool and use the slug exactly as shown. Test any slug at `https://cdn.simpleicons.org/{slug}`.

### Education — `Education.jsx`

```jsx
const education = [
  {
    degree: "BSc Your Degree",
    institution: "Your University",
    period: "2021 – 2025",
    location: "City, Country",
    note: "Graduated Month Year",
    primary: true,    // primary: true = large treatment
  },
  {
    degree: "Secondary Entry",
    institution: "School Name",
    period: "2014 – 2018",
    location: "City, Country",
    note: null,
    primary: false,   // primary: false = compact one-liner
  },
];
```

---

## Fonts

The portfolio uses [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) for the name heading and [DM Sans](https://fonts.google.com/specimen/DM+Sans) + [DM Mono](https://fonts.google.com/specimen/DM+Mono) for body and monospace text. Loaded via Google Fonts in `index.css`.

---

## Credits

- Icons via [Simple Icons](https://simpleicons.org) — free, open source, CDN-served
- Fonts via [Google Fonts](https://fonts.google.com)

---

## License

MIT — fork it, customize it, ship it.

---

Built by [Waqas Khalid](https://github.com/waqaskh094) · [LinkedIn](https://www.linkedin.com/in/waqaskh094/) · Greater Toronto Area
