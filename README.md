# Harsh Raj Anand — Personal Portfolio

A fast, accessible, mobile-first personal portfolio website showcasing my academic background, computer vision and Python projects, internship training, verified certifications, and resume.

> **Live URL:** [https://harsh-raj-anand.github.io/Portfolio/](https://harsh-raj-anand.github.io/Portfolio/) *(enable GitHub Pages with Source: GitHub Actions)*

---

## Features

- **Editorial Bento Design** — Calm warm-ivory light theme and deep forest-charcoal dark theme with forest-green and warm-bronze accents (zero blue UI colors).
- **Theme Management** — Supports `Light`, `Dark`, and `System` modes with persistent `localStorage` preference and zero initial flash.
- **Professional Motion System** — Centralized `Motion for React` transitions (hero stagger, active-section spring indicator, mobile drawer, project/certificate `layout` filtering, modal enter/exit) honoring `prefers-reduced-motion`.
- **Interactive Project Showcase** — Category filtering, abstract concept visuals, status badges, and accessible detail dialogs.
- **Certification Explorer (13 Credentials)** — Category filters, live search, sorting, lazy-loaded WebP thumbnails, credential ID copy, keyboard-navigable preview modal (`ArrowLeft`/`ArrowRight`/`Escape`), PDF downloads, and verified issuer links only where officially printed or encoded.
- **Assets** — EXIF-stripped profile portrait, original resume PDF (`Harsh_Raj_Anand_Resume.pdf`), and unmodified original certificate PDFs.
- **Accessibility & SEO** — Target WCAG 2.2 AA contrast, semantic landmarks, skip-to-content link, focus trapping, self-hosted fonts, Open Graph metadata, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.
- **GitHub Pages Ready** — Static single-page architecture compatible with both user sites (`/`) and project repository subpaths (`/<repo>/`).

---

## Tech Stack

- **Framework:** React + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + CSS custom property design tokens
- **Motion:** Motion for React (`motion`)
- **Icons:** Lucide React
- **Typography:** Self-hosted `@fontsource/plus-jakarta-sans`, `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Quality & Testing:** ESLint, Prettier, Vitest, React Testing Library, Playwright, axe-core
- **CI/CD:** GitHub Actions + GitHub Pages

---

## Project Structure

```text
.
├── .github/workflows/
│   ├── ci.yml                  # Lint, typecheck, format, unit tests & build
│   └── deploy.yml              # Automated GitHub Pages build & deployment
├── public/
│   ├── certificates/
│   │   ├── documents/          # Approved public PDF certificates
│   │   └── thumbnails/         # Optimized 960px WebP previews
│   ├── images/
│   │   ├── profile/            # EXIF-stripped responsive portraits
│   │   └── social/             # Open Graph social preview PNG
│   ├── resume/                 # Sanitized public resume PDF
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── animations/             # Motion tokens & reusable variants
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/site.ts          # Navigation & site URL configuration
│   ├── context/ThemeContext.tsx
│   ├── data/                   # Centralized content files
│   ├── hooks/
│   ├── styles/index.css
│   ├── types/
│   └── utils/
└── tests/
    ├── unit/                   # Vitest unit & component tests
    └── e2e/                    # Playwright E2E, responsive & axe tests
```

---

## Local Development

```bash
npm ci
npm run dev
```

### Common Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite dev server |
| `npm run build` | Typecheck and create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler check |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Verify Prettier formatting |
| `npm test` | Run Vitest unit/component tests |
| `npm run test:e2e` | Run Playwright E2E & WCAG tests against preview server |

---

## Updating Content

All personal data is separated from UI components inside `src/data/`:

- **Profile, summary, highlights & resume filename:** `src/data/profile.ts`
- **Social links:** `src/data/socials.ts`
- **Skills:** `src/data/skills.ts`
- **Projects:** `src/data/projects.ts`
- **Internships & training:** `src/data/training.ts`
- **Education:** `src/data/education.ts`
- **Certifications:** `src/data/certifications.ts`
- **Theme colors & typography tokens:** `src/styles/index.css`
- **Site URL & navigation items:** `src/config/site.ts`

### Adding a New Certificate
1. Review the PDF for private information (student roll numbers, phone numbers, signatures, addresses).
2. Place the approved PDF in `public/certificates/documents/<slug>.pdf` and a WebP thumbnail in `public/certificates/thumbnails/<slug>.webp`.
3. Add a typed entry to `src/data/certifications.ts`.

### Replacing the Resume or Profile Photo
- Replace `public/resume/Harsh-Raj-Anand-Resume.pdf` (ensure it is sanitized for public viewing) and update `updatedDate` / `versionLabel` in `src/data/profile.ts`.
- Replace optimized EXIF-stripped portraits in `public/images/profile/`.

---

## Deploying to GitHub Pages

### 1. Push this standalone folder to GitHub

Run these commands inside this repository folder (`github/`):

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY_NAME.git
git push -u origin main
```

### 2. Enable GitHub Pages via GitHub Actions

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy to GitHub Pages** workflow to finish under the **Actions** tab.
5. Open the published URL shown by the workflow output.

### 3. Configuring Site URL & Subpath (Optional)

The default Vite base path is `'./'`, which supports both user sites (`https://USERNAME.github.io/`) and project sites (`https://USERNAME.github.io/REPOSITORY_NAME/`).

To customize canonical SEO URLs (`index.html`, `public/robots.txt`, `public/sitemap.xml`) and optional repository variables:
- Set repository variable `VITE_SITE_URL` to your exact published URL (with trailing slash).
- Optionally set `VITE_BASE_PATH` (e.g., `/REPOSITORY_NAME/`).
- Update canonical/OG/sitemap URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` to match your live domain.
