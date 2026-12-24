# Katoikia website

The website of Katoikia, a family civil engineering office on Leros, Greece. It is in Greek and English, and you can switch between them from the header.

**Live site:** https://katoikia.com.gr

<p>
  <img src="docs/screenshot-desktop.jpg" alt="The English home page on a desktop screen" width="72%" />
  <img src="docs/screenshot-mobile-el.jpg" alt="The Greek home page on a phone" width="25%" />
</p>

## About this project

I built this for my family's engineering office. It was unpaid work and I treat it as a personal project. The text and contact details came from the family. The photos on the site are placeholders until real photos of the office's work are taken.

## What's on the site

- One page with the office, the people who work there, past projects and the services it offers.
- Greek and English copy. The language button in the header switches all of the visible text.
- A photo gallery for each project, which opens in a dialog.
- Contact details with tap-to-call phone numbers and a link to the office on Google Maps.
- A logo and wordmark drawn as SVG from the office's business card.
- The home page is rendered to static HTML at build time, so it loads without waiting for JavaScript.

## Tech stack

| Part      | Tool                                       |
| --------- | ------------------------------------------ |
| Framework | TanStack Start (React 19, TanStack Router) |
| Build     | Vite                                       |
| Styling   | Tailwind CSS 4                             |
| UI        | Radix UI (accordion, dialog), lucide-react |
| Language  | TypeScript                                 |
| Hosting   | GitHub Pages, deployed with GitHub Actions |

## Running it locally

You need Node.js 22 or newer.

```bash
npm ci
npm run dev
```

The dev server prints a local address to open in the browser.

| Script                 | What it does                                           |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Starts the dev server with hot reload                  |
| `npm run build:pages`  | Builds the site and saves the home page as static HTML |
| `npm run lint`         | Runs ESLint                                            |
| `npm run typecheck`    | Runs the TypeScript compiler without writing files     |
| `npm run format`       | Formats the code with Prettier                         |
| `npm run format:check` | Checks the formatting without changing files           |

## Deployment

Every pull request and every push to `main` runs `.github/workflows/deploy-pages.yml`. It installs the packages, runs the linter, the formatting check, the type check and `npm audit`, and builds the site. On `main` it then publishes `.output/public` to GitHub Pages. Dependabot opens monthly pull requests for package and GitHub Actions updates.

The site is served from the office's own domain, katoikia.com.gr, which is set as the custom domain in the repo's Pages settings. The workflow passes `/` to the build in `PAGES_BASE_PATH`. To serve it from a sub-path such as `/island-home-visions/` instead, change that value.

## Project structure

```
src/
  routes/
    __root.tsx      Page shell, fonts, icons and the error page
    index.tsx       The home page and all of its Greek and English text
  router.tsx        Router setup, including the GitHub Pages sub-path
  components/
    brand/Logo.tsx  House mark and wordmark
    ui/             Accordion and dialog
  lib/utils.ts      Class name helper
  assets/           Photos
  styles.css        Colours, fonts and Tailwind setup
public/             Favicons and robots.txt
scripts/
  render-static.mjs Saves the rendered home page as index.html and 404.html
docs/               Screenshots for this README
```
