# Navatej Kunchakuri — Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide React.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Make it yours

All content lives in `src/data/`. Components never need editing for content changes.

| File | What it controls |
|---|---|
| `profile.js` | name, role, tagline, About text, GitHub / LinkedIn / email, form endpoint |
| `education.js` | education timeline |
| `skills.js` | skill groups |
| `projects.js` | project cards (empty `github` / `live` hides that button) |
| `achievements.js` | achievements and certifications |

Text written as `[EDIT: ...]` is a placeholder and appears highlighted in yellow on the page.
An empty `linkedin` or `email` hides that link.

```bash
npm run check:placeholders            # list everything still to fill in
npm run check:placeholders -- --strict  # exit 1 if anything is left (CI)
```

**Resume:** add your PDF as `public/resume.pdf`, then set `resume: 'resume.pdf'` in `profile.js`. The download buttons stay hidden until you do.

**Contact form:** with an email set, the form opens the visitor's mail app with the message
pre-filled. For direct delivery, create a free Formspree or Web3Forms form and paste its URL into `formEndpoint`.

**Colours / fonts:** edit the `@theme` block at the top of `src/index.css`.

## Structure

```
src/
├── data/         content (edit these)
├── components/
│   ├── layout/   Navbar, Footer
│   ├── sections/ Hero, About, Education, Skills, Projects, Achievements, Contact
│   └── ui/       Button, SpotlightCard, Reveal, AuroraBackground, StatusCard, ...
├── hooks/        useScrollSpy
└── lib/          motion variants, utils
```

## Deploy

Upload the repo to GitHub, then import it on Vercel or Netlify. Build command `npm run build`,
output directory `dist`. The build uses relative paths, so it also works on GitHub Pages.
