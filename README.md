# Harsh Raj Anand — Portfolio

Personal portfolio showcasing my work in computer vision and machine learning, technical skills, internships, education, and certifications.

**Live Site:** [harsh-raj-anand.github.io/Portfolio](https://harsh-raj-anand.github.io/Portfolio/)

## Highlights

- Responsive single-page layout with Light, Dark, and System themes
- Subtle 3D floating geometric accents and smooth scroll/filter animations (`prefers-reduced-motion` supported)
- Project showcase with category filtering and detail modals
- Searchable, filterable certification viewer with PDF previews and verification links
- Accessible keyboard navigation and automated WCAG 2.2 AA checks

## Tech Stack

- React, TypeScript, Vite
- Tailwind CSS v4, Motion for React, Lucide Icons
- Self-hosted fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- ESLint, Prettier, Vitest, Playwright, axe-core
- GitHub Actions & GitHub Pages

## Structure

```text
├── public/          # Profile images, project visuals, resume PDF, certificates
├── src/
│   ├── animations/  # Motion presets
│   ├── components/  # Layout, sections, and UI dialogs
│   ├── data/        # Portfolio content (profile, skills, projects, certs, etc.)
│   └── styles/      # Theme tokens and CSS utilities
└── tests/           # Unit (Vitest) and E2E/a11y (Playwright) tests
```

## Run Locally

```bash
npm ci
npm run dev
```

Useful scripts:

```bash
npm run build        # Typecheck and build into dist/
npm run lint         # Run ESLint
npm run format:check # Check Prettier formatting
npm test             # Run unit tests
npm run test:e2e     # Run Playwright E2E and accessibility tests
```

## Updating Content

Edit the typed data files in `src/data/` and replace corresponding files in `public/` (`resume/`, `certificates/`, `images/`). Pushing to `main` automatically rebuilds and deploys the site via GitHub Actions.
