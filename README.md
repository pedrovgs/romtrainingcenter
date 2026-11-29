# R.O.M Training Center

A responsive, multilingual static website for R.O.M Training Center in Málaga, built with [Astro](https://astro.build/) and deployed to GitHub Pages at <https://pedrovgs.github.io/romtrainingcenter/>. The site is available in Spanish, English, German, Italian, French, and Dutch. At the root URL, the browser's preferred language is used when supported; Spanish is the fallback. Direct language URLs always show the selected language.

## Requirements

- [Node.js](https://nodejs.org/) 22 or later
- npm (included with Node.js)

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Astro (usually <http://localhost:4321>). The localized pages are generated at `/es/`, `/en/`, `/de/`, `/it/`, `/fr/`, and `/nl/`.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`; the project URL base is configured once in `astro.config.mjs`.

## PixiJS animations

PixiJS is available for browser-side tile and spritesheet animations. Use `src/lib/pixi.ts` to create a transparent canvas that resizes with its host; initialize it from a client-side script, not Astro frontmatter. For example, load a PixiJS spritesheet and play one of its named animations:

```ts
import { AnimatedSprite, Assets, Spritesheet } from 'pixi.js';
import { createPixiApplication } from '../lib/pixi';

const container = document.querySelector<HTMLElement>('[data-pixi-stage]');
if (container) {
  const app = await createPixiApplication(container);
  const sheet = await Assets.load<Spritesheet>(`${import.meta.env.BASE_URL}images/animations/tiles.json`);
  const animation = new AnimatedSprite(sheet.animations.run);
  animation.anchor.set(0.5);
  animation.position.set(app.screen.width / 2, app.screen.height / 2);
  animation.play();
  app.stage.addChild(animation);
}
```

Place spritesheet JSON and image assets in `public/images/animations/`. Include the site base in asset URLs so they also work on the GitHub Pages project path. Destroy the application with `app.destroy({ removeView: true }, { children: true })` when its host is removed.

The landing-page hero has a PixiJS surprise animation: click the emblem three times to play one of two weightlifting spritesheets once. The animation uses 240 frames from the original 24 fps video, displayed in a fixed bottom-left viewport stage capped at 20% of screen height. The downsized transparent WebP sheets are around 2 MB each. Additional groups of three clicks queue another one-shot animation without restarting or interrupting playback. PixiJS and the randomly selected animation sheet are loaded only after the first three clicks; the application and any previously selected sheets stay cached for subsequent playback.

## Site content and translations

- `src/data/translations.ts` contains the page copy, FAQs, training descriptions, and monthly plans for all six languages.
- `src/components/TrainingCenterPage.astro` is the shared page layout.
- `src/components/PolicyPage.astro` provides the shared layout for `/legal/`, `/privacy/`, and `/cookies/`.
- `src/pages/index.astro` serves Spanish as the default language; `src/pages/[lang]/index.astro` generates the other localized routes.
- `public/images/` contains the supplied R.O.M logos.

Published rates, contact information and the timetable UI are based on the center's public information. Free-trial calls to action open a prefilled WhatsApp message in the visitor's selected language.

## Google Analytics

Google Analytics 4 is optional and disabled by default. To enable it, create or select a GA4 web data stream and copy its Measurement ID (`G-...`). In GitHub, open **Settings → Secrets and variables → Actions → Variables**, add the repository variable `PUBLIC_GA_MEASUREMENT_ID` with that ID, then redeploy `main` (or run the workflow manually). The deploy workflow passes this variable into Astro's build; the tag is included only when the value has the expected `G-...` format. No API key or secret is needed for the public GA4 Measurement ID. Keep analytics and consent requirements appropriate to the site's visitors and applicable privacy rules.

## SEO and AI search

Each localized page has a translated title and description, language declaration, canonical URL, reciprocal `hreflang` links, Open Graph/Twitter metadata, and crawlable static HTML. Canonical and sitemap URLs use the GitHub Pages project URL, `https://pedrovgs.github.io/romtrainingcenter/`. The root route uses the browser language when supported and falls back to Spanish; language-prefixed routes remain directly accessible. The sitemap includes the six locale URLs, their alternate-language references and an `x-default` Spanish fallback, while excluding the browser-detecting root to avoid competing with the Spanish canonical URL. `public/robots.txt` allows general crawling and explicitly allows the search/user-request crawlers `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, and `Claude-User`. These crawlers have different purposes: OpenAI's `GPTBot` and Anthropic's `ClaudeBot` are training crawlers, while `Google-Extended` controls certain Google generative-AI uses. They currently inherit the wildcard allow rule. Add explicit disallow rules only after deciding the desired training/data-use policy; those rules are separate from Google Search indexing.

The page also presents location, contact and published pricing information as text and includes connected `HealthClub`, `WebSite`, and `WebPage` JSON-LD. Business name, address, phone and map coordinates are based on the center's public listing; no opening hours or direct Google Business Profile URL were confirmed there, so they are not asserted in structured data. The legal, privacy and cookie pages are published in Spanish at `/legal/`, `/privacy/`, and `/cookies/`. The cookie page documents the optional GA4 tag without a consent banner or preference controls; review consent requirements before enabling analytics. The price range reflects the published €8 extra member class through €130 ten-class pass. The FAQ content is visible and answers common visit, price, location, booking and service questions. Discipline names are also included in visible translated descriptions; list only services the gym actually offers.

For ongoing measurement, verify the deployed sitemap and robots file, submit the sitemap in Google Search Console and Bing Webmaster Tools, use Bing AI Performance reporting when available, track Search Console and Google Business Profile performance separately, and review analytics for AI referrals such as `utm_source=chatgpt.com`. Search/AI citations vary and are not guaranteed by metadata or structured data. If a custom domain becomes available later, set the GitHub Actions repository variable `PUBLIC_SITE_URL` to its HTTPS URL (for example, `https://romtrainingcenter.com`) and configure the same domain in GitHub Pages. The Astro build will then use the custom-domain root path and the deploy workflow will add the matching `CNAME` file automatically; no source changes are needed. Confirm business details, current offers and opening hours with the center.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main` or manual dispatch. In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The site URL is read from the `PUBLIC_SITE_URL` Actions variable, defaulting to `https://pedrovgs.github.io/romtrainingcenter/` when unset.
