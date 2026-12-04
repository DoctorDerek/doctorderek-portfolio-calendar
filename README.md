[![Production](https://img.shields.io/website?url=https%3A%2F%2Fportfolio-calendar.doctorderek.com%2F&up_message=live&down_message=offline&label=production&logo=vercel&logoColor=white)](https://portfolio-calendar.doctorderek.com/) [![Codecov](https://codecov.io/gh/DoctorDerek/doctorderek-portfolio-calendar/graph/badge.svg)](https://app.codecov.io/gh/DoctorDerek/doctorderek-portfolio-calendar) [![ESLint, Vitest, and XState](https://github.com/DoctorDerek/doctorderek-portfolio-calendar/actions/workflows/eslint-vitest-xstate.yml/badge.svg)](https://github.com/DoctorDerek/doctorderek-portfolio-calendar/actions/workflows/eslint-vitest-xstate.yml) [![Playwright E2E](https://github.com/DoctorDerek/doctorderek-portfolio-calendar/actions/workflows/playwright.yml/badge.svg)](https://github.com/DoctorDerek/doctorderek-portfolio-calendar/actions/workflows/playwright.yml)

# Calendar

A responsive TypeScript calendar for creating, color-coding, reviewing, and deleting reminders.

[Open the production application →](https://portfolio-calendar.doctorderek.com)

## Product highlights

- Navigate a responsive six-week monthly calendar.
- Create reminders with a selected date, time, color, and maximum 30-character description.
- Keep reminders chronologically ordered and review or delete them from a daily agenda.
- Switch calendar entries between compact icons and visible appointment times.
- Choose light or dark mode manually, or follow the operating-system preference by default.

## Technology

| Domain                 | Implementation                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Application            | Next.js 16 and React 19                                                                                       |
| State                  | Redux Toolkit 2 and React Redux 9                                                                             |
| Interface              | Tailwind CSS 4, native HTML dialogs and date/time inputs                                                      |
| Interaction            | next-themes 0.4, Motion reminder-list choreography, native CSS transitions, and system reduced-motion support |
| Dates                  | Day.js 1                                                                                                      |
| Delivery               | Bounded responsive WebP optimization, one-year image caching, static asset hashes, and self-hosted Roboto     |
| Tooling                | TypeScript 6, ESLint 9, Prettier 3, Node.js 24, and pnpm 11                                                   |
| Quality infrastructure | Vitest 4 with 100% measured coverage, Playwright 1, GitHub Actions, Vercel previews, and Codecov              |

Production builds run strict TypeScript validation. Pull requests run ESLint and Vitest coverage and publish an advisory static XState v5 state-machine diff visualization. When a same-repository pull request is open and its current commit has a successful Vercel Preview, Playwright runs across Chromium, Firefox, and WebKit. The shared fixture skips the Vercel toolbar for automation and reuses a short-lived GitHub OIDC token on protected Previews while it covers the test timeout. The test suite covers calendar navigation and day selection, theme and display toggles, reminder persistence and workflows, keyboard interaction, accessibility-sensitive behavior, and reduced-motion behavior.

## Mobile Web Lighthouse Measurements

Latest successful automated Lighthouse scores for the canonical production website, measured with Lighthouse’s standard mobile emulation against [portfolio-calendar.doctorderek.com](https://portfolio-calendar.doctorderek.com/). The badges and linked HTML report come from the audit with the median performance score among five production runs.

[![Mobile Web Lighthouse Performance](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdoctorderek.github.io%2Fdoctorderek-portfolio-calendar%2Flighthouse-results.json&query=%24.performance&label=performance&suffix=%2F100&logo=lighthouse&logoColor=white&color=informational)](https://doctorderek.github.io/doctorderek-portfolio-calendar/) [![Mobile Web Lighthouse Accessibility](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdoctorderek.github.io%2Fdoctorderek-portfolio-calendar%2Flighthouse-results.json&query=%24.accessibility&label=accessibility&suffix=%2F100&logo=lighthouse&logoColor=white&color=informational)](https://doctorderek.github.io/doctorderek-portfolio-calendar/) [![Mobile Web Lighthouse Best Practices](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdoctorderek.github.io%2Fdoctorderek-portfolio-calendar%2Flighthouse-results.json&query=%24.bestPractices&label=best%20practices&suffix=%2F100&logo=lighthouse&logoColor=white&color=informational)](https://doctorderek.github.io/doctorderek-portfolio-calendar/) [![Mobile Web Lighthouse SEO](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdoctorderek.github.io%2Fdoctorderek-portfolio-calendar%2Flighthouse-results.json&query=%24.seo&label=SEO&suffix=%2F100&logo=lighthouse&logoColor=white&color=informational)](https://doctorderek.github.io/doctorderek-portfolio-calendar/)

## Local development

The repository pins Node.js 24 in `.node-version` and pnpm 11 in `package.json`.

```bash
fnm use
corepack enable pnpm
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

Run the project’s current quality gates before submitting changes:

```bash
pnpm audit --prod
pnpm peers check
pnpm exec vitest run --coverage
pnpm build
pnpm lint
pnpm format
pnpm exec tsc --noEmit
git diff --check
```

The repository also exposes `pnpm test`, `pnpm test:e2e`, and `pnpm test:e2e:ui` for its configured Vitest and Playwright environments.

### TypeScript lint coverage

`pnpm lint` scans the whole repository, including application code, tests, and root configuration. The shared DoctorDerekCICD quality workflow separately checks that every tracked `.ts`, `.tsx`, `.mts`, and `.cts` file has an effective ESLint configuration with enabled TypeScript rules, or an explicit ignore. Missing configuration coverage fails that check; ordinary lint findings retain the existing advisory policy.

`eslint.config.ts` owns the application’s rules. It combines Next.js Core Web Vitals with the installed Next.js TypeScript preset, scoped to TypeScript files. Generated output and private scratch files remain ignored. Calendar needs no additional rule exceptions; future justified exceptions belong in this configuration, not inline suppressions or whole-file ignores.

The installed Prettier 9 configuration has no TypeScript declarations, so its existing import-level type workaround remains in `eslint.config.ts`. This is a compiler compatibility boundary, not an ESLint rule exemption. The documented `eslint-plugin-only-warn` side-effect import preserves advisory diagnostics without pretending it is an ESLint plugin object.

`eslint.config.test.ts` exercises the real ESLint configuration against valid JSX, unsafe types, unused imports, invalid Hooks usage, fatal syntax errors, and scope boundaries. Configuration coverage is not type-aware linting or runtime correctness: strict TypeScript checking and the existing Vitest and Playwright checks retain those separate responsibilities.

## Provenance

[AmTote](https://github.com/AmTote/calendar-appointments) supplied the original React and Redux calendar as a take-home exercise and instructed candidates to fork it and submit a completed repository link. This portfolio edition preserves that provenance while documenting Dr. Derek Austin’s substantial modernization and product work, including the reminder workflow, Redux Toolkit state, strict TypeScript architecture, Next.js migration, responsive interface, theme system, continuous integration, and Vercel delivery.

## License and credits

Copyright © 2026 Dr. Derek Austin. All rights reserved. See [LICENSE.txt](LICENSE.txt).

- Background photograph by Benjamin Patin via [Unsplash](https://unsplash.com/).
- Animated theme control by [@bartkozal](https://codesandbox.io/s/dark-mode-toggle-si6k2?file=/src/DarkModeToggle.js), used with permission.
- Spiral-calendar favicon generated from Twitter Twemoji under CC BY 4.0; see the complete [favicon attribution](public/favicon-io/about.txt).
