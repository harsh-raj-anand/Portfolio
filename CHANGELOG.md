# Changelog

All notable changes to this portfolio website are documented here.

## [1.5.0] — 2026-12-23

### Added
- Simplified theme mode to a clean 2-state **Light ↔ Dark** toggle (desktop icon & mobile segmented control) with zero-flash persistence.
- Added an iOS-inspired **Liquid Glass** ON/OFF toggle right beside the theme button with calm natural-lighting botanical/twilight backdrops, frosted translucent cards/navbar/footer/modals, and nested specular inner highlights.
- Added smooth damped 3D tilt across all tiles (desktop & mobile) and a natural `100px` real-time Liquid Glass reflection glow on desktop hover only (skipped on touch devices to avoid scroll jitter).
- Added a responsive **Send a message** Contact Us form with validation, pre-filled `mailto:` launch, and 1-click Copy Message fallback.

### Fixed
- Kept `SectionHeader` headings immediately readable (`opacity: 1`) during scroll reveals.

## [1.4.0] — 2026-12-23

### Updated
- Replaced hosted resume PDF with the latest `Harsh_Raj_Anand_Resume.pdf` (23 Dec 2026).
- Synced Technical Skills with 8 balanced categories including OpenCV, YOLOv8, PyTorch, ONNX, ONNX Runtime, TensorRT, CUDA, Label Studio, Jupyter Notebook, and Data Augmentation.
- Updated primary project to **Real-Time Object Detection System** (~700 annotated images, ONNX Runtime & TensorRT GPU-accelerated inference) and normalized **Handwritten Digit Recognition System**.
- Added **Expected Graduation: 2027** to B.Tech Education and updated location to `Banka, Bihar, India`.

## [1.3.0] — 2026-12-22

### Changed
- Trimmed the portfolio Certifications section and `public/certificates/` assets to match the exact 6 certificates listed on the current resume (`NPTEL C`, `NPTEL Soft Skill Development`, `Edulogy`, `EzyIntern`, `Spoken Tutorial C++`, `Spoken Tutorial Python`).
- Removed empty `Cybersecurity` category and corresponding Cisco/Sololearn/Spoken Tutorial Intro references from Skills and Education notes.
- Updated `Credentials` highlight to `6 Completed` and category label to `Soft Skills`.

## [1.2.4] — 2026-12-21

### Fixed
- Fixed mobile clipping on Contact cards (`Prefer direct email?` and `Profiles & Links`) by adding explicit `grid-cols-1` and `min-w-0` constraints across all responsive grids and wrapping long email/handle strings cleanly down to 320px.
- Added an explicit Playwright bounding-box assertion ensuring Contact cards stay strictly inside `320px`, `360px`, and `390px` viewports.

### Added
- Randomized 3D floating geometric model placement across curated non-overlapping perimeter slots on every page load (visible on both desktop and mobile).
- Added a subtle, GPU-composited `AmbientBackground` animation (slowly drifting architectural grid and low-opacity forest-green / warm-bronze washes, paused under `prefers-reduced-motion`).

## [1.2.3] — 2026-12-21

### Changed
- Standardized all resume action labels from `View CV` / `Download CV` to `View Resume` / `Download Resume`.
- Added three lightweight, non-blue pure-CSS 3D floating geometric accents (wireframe double cube, orbital rings, and mini cube) that respect `prefers-reduced-motion`.

## [1.2.2] — 2026-12-21

### Changed
- Replaced `public/certificates/documents/edulogy-c-programming.pdf` and its WebP thumbnail with the completely unmodified original `Edulogy.pdf` as requested; removed the redaction notice. All 13 hosted certificate PDFs now match the originals byte-for-byte.

## [1.2.1] — 2026-12-21

### Added
- Composited the owner's Free Fire gameplay frame (`frame_00473.jpg`) with its matching Roboflow RGBA annotation overlay (`download.png`) into responsive WebP project thumbnails (`1200×750` and `720×450`) and updated project cards and detail modal to `aspect-[16/10]` with unobstructed badges placed below the image.

## [1.2.0] — 2026-12-21

### Changed
- Rewrote all section headers, descriptions, skill contexts, project copy, and contact text into natural, authentic first-person engineering language.
- Removed `Source:` footers from skill cards, removed the developer `src/data/projects.ts` note from the Projects section, and tightened project visual captions and resume/CV button wording.

## [1.1.1] — 2026-12-21

### Changed
- Switched hosted resume PDF in `public/resume/Harsh-Raj-Anand-Resume.pdf` to the owner's original `Harsh_Raj_Anand_Resume.pdf` (21 Dec 2026) as explicitly requested.

## [1.1.0] — 2026-12-21

### Updated
- Synced portfolio content and sanitized public web resume PDF with updated resume (`Harsh_Raj_Anand_Resume.pdf`, 21 Dec 2026).
- Updated headline to *Computer Science & Engineering (AI & ML) Undergraduate*.
- Updated Education with **7.57 / 10 CGPA** (up to 6th semester), **Bihar Engineering University, Patna**, Class XII **74.80% (PCMB)**, Class X **84.20%**, and **Bihar School Examination Board, Patna**.
- Added **Matplotlib**, **Seaborn**, and **Scikit-Learn** to Technical Skills.
- Updated second project to **Hand-Written Digit Recognition System** (*Team Project · EMNIST Classification*) with a new EMNIST matrix concept visual and `Machine Learning` category filter.
- Aligned Certifications (13) and Internships & Training (2: EzyIntern & Edulogy) to match current verified resources after `Future Intern.pdf` was removed.
- Made Hero CGPA badge and Certifications section count dynamic.

## [1.0.0] — 2026-12-21

### Added
- Initial standalone React + TypeScript + Vite + Tailwind CSS v4 + Motion for React portfolio inside `github/`.
- Light, Dark, and System theme system with zero-flash bootstrap and WCAG 2.2 AA contrast validation.
- Sticky navigation with active-section spring indicator, theme toggle, resume CTA, and animated mobile drawer.
- Editorial Hero, About, Skills, Projects, Internships & Training, Education, Certifications, Contact, and Footer sections.
- Interactive project filtering and accessible project detail modal with concept visuals.
- Certification explorer covering 14 unique credentials with category filters, live search, sort toggle, lazy WebP thumbnails, credential ID copy, keyboard-accessible preview modal, and verified QR links.
- Privacy-sanitized public assets: EXIF-stripped profile portraits, redacted public copy of Edulogy certificate, sanitized public web resume PDF, non-blue SVG favicon, and Open Graph preview card.
- Vitest unit tests, Playwright E2E + responsive + axe-core WCAG 2.2 AA tests, and GitHub Actions CI + GitHub Pages deployment workflows.
