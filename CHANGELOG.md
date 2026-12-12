# Changelog

## Unreleased · Phase 6

- Removed the legacy `gh-pages` CLI and its npm deployment scripts. The GitHub Pages artifact workflow is the release path.
- Updated the runbook for a reviewed release branch and separate approvals for the merge, Pages source change, and production deployment.

## Unreleased · Phase 5.1

- Standardized local development and GitHub Actions on Node.js 24.24.0 LTS.
- Upgraded React Router DOM to 7.18.7, Vite to 8.4.2, and Vitest to 5.1.2. Kept the prior browser build targets and adapted the DOM matcher setup for Vitest 5.
- Updated the React SWC plugin, development tagger, and TypeScript ESLint for the approved toolchain.
- Updated the Tailwind configuration transpiler to Sucrase 3.35.1 to remove an affected transitive glob dependency.
- Replaced the push-triggered branch deployment with a manually dispatched GitHub Pages artifact workflow. Publishing requires an explicit input on `main`.
- Added a branded static 404 and a release runbook. The obsolete CV deletion remains in the release diff, and the build contains no PDF.

## Unreleased · Phase 4.1

- Updated affected dependencies within their existing version ranges and removed unused React Query, Zod, form-resolver, and typography packages. Kept build-only animation tooling out of the npm production dependency group.
- Pinned TypeScript ESLint to the latest resolved dependency line compatible with the existing Node 18 deployment environment.
- Reduced generated Tailwind CSS by limiting utility scanning to the portfolio and the shared UI modules it renders.
- Added a smaller hero portrait with a matching preload for narrow, lower-density screens. Preserved the larger WebP and original JPEG fallbacks.
- Skipped the initial navigation layout measurement on unscrolled visits while preserving deep links, history, and keyboard behavior.

## Unreleased · Phase 4

- Removed unused query, tooltip, and toast providers from the portfolio entry point to reduce the production JavaScript bundle.
- Prioritized the portrait through a document preload, avoiding a development warning from React 18.
- Self-hosted the existing Inter and JetBrains Mono fonts and shipped a smaller WebP portrait with the original JPEG fallback.
- Restricted the development server to loopback and denied requests for local backup directories, backup files, and Git metadata.
- Refreshed the npm Browserslist data and added regression tests for section links, mobile-menu focus, approved projects, and CV privacy.
- Made the mobile navigation disclosure respond consistently to Enter, Space, and Escape across the tested browsers.

## Unreleased · Phase 3

- Redesigned the portfolio with a navy, cyan, and teal system, a portrait-led hero, and a lightweight network topology motif.
- Reorganized technical skills, experience, education, projects, and co-authored publications for faster scanning. Illustrated the approved project workflows using their documented functionality.
- Added scroll-aware navigation, retained native section links and history, and added section entrances that respect reduced-motion preferences.
- Restyled the existing contact channels and email-draft form. Updated the social preview to match the redesigned homepage.

## Unreleased · Phase 2.1

- Removed superseded experience, training, and portfolio project cards and their unused internship photos.
- Refined the USB activity monitoring and log-based alerting project descriptions using the details already documented for each project.
- Moved the old CV to an ignored local backup outside the published files. The CV download remains inactive pending approval of a public replacement.
- Fixed the repository-wide lint findings by simplifying equivalent TypeScript types, importing the Tailwind animation plugin, and separating shared variant helpers from component exports.
- Refreshed the social preview to match the current homepage and its available actions.

## Unreleased · Phase 2

- Repositioned the English-language portfolio around network engineering, telecommunications, applied AI, and research.
- Updated education, professional experience, volunteer IT support, technical skills, and contact details using the 2026 CV.
- Added both 2026 journal articles with publisher metadata and DOI links.
- Preserved existing experience and project entries pending editorial review. Updated the portfolio repository link and removed placeholder project actions.
- Updated production URLs, social metadata, the canonical URL, local favicon, and sitemap.
- Added native section links, browser history, mobile disclosure controls, focus styling, reduced-motion support, and keyboard-accessible carousel controls.
- Prepared a base-aware CV link. The download control stays disabled pending approval of the public PDF.
