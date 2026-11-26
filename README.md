# R.O.M Training Center

A responsive, multilingual static website for R.O.M Training Center in Málaga, built with [Astro](https://astro.build/) and deployed to GitHub Pages at <https://romtrainingcenter.com>. The site is available in Spanish, English, German, Italian, French, and Dutch. At the root URL, the browser's preferred language is used when supported; Spanish is the fallback. Direct language URLs always show the selected language.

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

The production site is generated in `dist/`.

## Site content and translations

- `src/data/translations.ts` contains the page copy, FAQs, training descriptions, and monthly plans for all six languages.
- `src/components/TrainingCenterPage.astro` is the shared page layout.
- `src/pages/index.astro` serves Spanish as the default language; `src/pages/[lang]/index.astro` generates the other localized routes.
- `public/images/` contains the supplied R.O.M logos.

The published rates and contact information were transcribed from the center's public WodBuster site. The current timetable is intentionally not duplicated: the schedule CTA links to WodBuster, where visitors can see up-to-date classes and booking availability. A floating WhatsApp contact button opens a prefilled message in the visitor's selected language.

## SEO and AI search

Each localized page has a translated title and description, language declaration, canonical URL, reciprocal `hreflang` links, Open Graph/Twitter metadata, and crawlable static HTML. Canonical and sitemap URLs use the intended final HTTPS domain, `romtrainingcenter.com`. The root route uses the browser language when supported and falls back to Spanish; language-prefixed routes remain directly accessible. The sitemap includes the six locale URLs, their alternate-language references and an `x-default` Spanish fallback, while excluding the browser-detecting root to avoid competing with the Spanish canonical URL. `public/robots.txt` allows general crawling and explicitly allows the search/user-request crawlers `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, and `Claude-User`. These crawlers have different purposes: OpenAI's `GPTBot` and Anthropic's `ClaudeBot` are training crawlers, while `Google-Extended` controls certain Google generative-AI uses. They currently inherit the wildcard allow rule. Add explicit disallow rules only after deciding the desired training/data-use policy; those rules are separate from Google Search indexing.

The page also presents location, contact and published pricing information as text and includes connected `HealthClub`, `WebSite`, and `WebPage` JSON-LD. The price range reflects the published €8 extra member class through €130 ten-class pass. Confirm that range and every business detail against the current WodBuster listing before publishing schema updates. Keep the public legal business name, address, phone, hours and details consistent with WodBuster and the Google Business Profile. The FAQ content is visible and answers common visit, price, location, booking and service questions. The discipline names remain in translated descriptions; use useful visible content for any services the gym actually offers, rather than relying on metadata alone.

For ongoing measurement, verify the deployed sitemap and robots file, submit the sitemap in Google Search Console and Bing Webmaster Tools, use Bing AI Performance reporting when available, track Search Console and Google Business Profile performance separately, and review analytics for AI referrals such as `utm_source=chatgpt.com`. Search/AI citations vary and are not guaranteed by metadata or structured data. Before launch, configure `romtrainingcenter.com` as the GitHub Pages custom domain, point the domain DNS records to GitHub Pages, and enable HTTPS in GitHub Pages settings. Confirm the public legal business name, coordinates, current offers and opening hours with the center. The descriptions mention the requested disciplines for discoverability, but their availability was not verified on the public schedule during this review; ensure visible service copy reflects what the gym currently offers.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on pushes to `main` or manual dispatch. In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, and configure `romtrainingcenter.com` under **Settings → Pages → Custom domain**. The `public/CNAME` file preserves the domain in Pages deployments. Point DNS for the apex and `www` host as documented by GitHub Pages, then enable **Enforce HTTPS** after DNS verification and certificate provisioning. Astro's canonical host is configured in `astro.config.mjs`.
