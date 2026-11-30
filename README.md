# autoex.kz

Landing page for the Autoex production studio: React 19 + TypeScript + Vite,
three languages (Russian, English, Kazakh) via `react-i18next`, SCSS styles, and
one PHP endpoint for the contact form.

## Requirements

- Node.js 20.19 or newer (the project is developed on Node 24)
- npm (the only lockfile is `package-lock.json`)

## Scripts

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm start`       | Dev server on <http://localhost:3000> with hot reload      |
| `npm run build`   | Type-checks, then builds for production into `build/`     |
| `npm run typecheck` | `tsc --noEmit` only                                     |
| `npm run preview` | Serves `build/` locally to check the production bundle    |
| `npm test`        | Runs the Vitest suite once                                |
| `npm run test:watch` | Vitest in watch mode                                   |
| `npm run lint`    | ESLint over the whole project                             |

The contact form posts to `/api/sendmail.php`. The dev server has no PHP, so in
development the form reports a connection error. Test the form on the deployed
site or any PHP-enabled host.

## Project layout

```
index.html                 Vite entry page (meta tags, favicon, manifest)
assets/                    Design sources that are not deployed (brand logo grid)
scripts/cut-brand-logos.py Cuts assets/brand-logo-grid.png into public/images/brands/
public/                    Copied verbatim into build/
  favicon.ico, manifest.json, robots.txt
  api/sendmail.php         Contact form mail endpoint (PHP)
  images/
    logo/                  Site logo (navbar) and the 192/512 app icons
    banner/                Banner background photo
    brands/                One transparent PNG per brand in the brand strip
    services/              Service previews (WebP)
    ui/                    Carousel arrows
src/
  index.tsx, App.tsx       Bootstrap and i18n provider
  Layout.tsx               Page sections in order
  components/<Name>/       One folder per component: <Name>.tsx + <Name>.scss
  data/services.ts         Service ids and their media (source of the ServiceId type)
  data/brands.ts           Brand strip under the services
  data/stats.ts            The figures under the banner (years are computed from 2010)
  config/i18n.config.ts    i18next setup, language list; i18next.d.ts types t() keys
  locales/{ru,en,kk}/translation.json  All user-facing text, one file per language
  _colors.scss, _layout.scss   Shared variables, vw() helper, global layout
```

Styles are compiled by Vite from the `.scss` files. Do not commit compiled CSS.

Design tokens live in `src/_colors.scss`: surfaces, text colours, the single
orange accent, line colours, radius and the shared easing. Components use the
tokens rather than raw colours.

Two typefaces, both self-hosted from `@fontsource-variable` (imported in
`src/index.tsx`, bundled into `build/assets/`): Inter for body text and UI,
Montserrat for the main heading, section titles and the figures under the
banner. Both cover the Kazakh Cyrillic letters. No request goes to Google Fonts.

Layout breakpoints (`src/_colors.scss`): the design is 1280px wide. Between
1280px and 768px every size scales with the viewport through the `vw()` helper.
At 768px and below (`$mobile-width`) each component switches to a stacked
mobile layout with fixed sizes; those rules sit at the end of each `.scss` file.

## Brand logos

`src/data/brands.ts` lists the brands shown under the services. Each entry
renders its `logo`, or its name as text when it has none. The current PNGs in
`public/images/brands/` are cut from `assets/brand-logo-grid.png` by

    python scripts/cut-brand-logos.py

(needs Pillow and NumPy). The script crops each grid cell to its opaque pixels
and turns the dark cosmetics wordmarks white so they stay visible on the dark
page. To add a brand by hand, place an SVG or transparent PNG in
`public/images/brands/` and set `logo: "/images/brands/<file>"`. Logos display
in grey at 36px high and go full colour on hover. An empty list hides the strip.

## Languages

Russian is the reference locale. English (`en`) and Kazakh (`kk`, shown as KZ)
must contain exactly the same keys: the TypeScript `satisfies` check in
`i18n.config.ts` and `src/locales/locales.test.ts` both fail when a key is
missing or an interpolation placeholder differs.

The language is detected from the visitor's saved choice (`localStorage`, key
`autoex-lang`), then from the browser language, and falls back to Russian. The
RU / EN / KZ switch in the navbar changes the page, `<html lang>`, the title
and the meta description.

Translation keys are typed: `t("banner.title")` compiles, a misspelled key does
not. Adding text means adding it to all three `translation.json` files first.

## Contact form endpoint

`public/api/sendmail.php` validates every field, rejects header injection,
drops honeypot submissions, and replies with plain text:

| HTTP | Body      | Meaning                                 |
| ---- | --------- | --------------------------------------- |
| 200  | `success` | Mail sent                               |
| 422  | `invalid` | A field is missing or malformed         |
| 500  | `error`   | `mail()` failed on the server           |
| 405  | `error`   | Method other than POST                  |

The recipient and sender addresses are set at the top of the file. To override
them without touching git, create `public/api/config.php` (ignored by git):

```php
<?php
return [
    "to"   => "someone@example.com",
    "from" => "info@autoex.kz",
];
```

## Deployment (Plesk)

1. `npm ci && npm run build`
2. Upload the contents of `build/` to the domain's document root in Plesk
   (usually `httpdocs/`), replacing the previous files.
3. PHP must be enabled for the domain so `/api/sendmail.php` executes.
   `build/api/sendmail.php` is copied from `public/api/` automatically.
4. Open the site and send a test message through the form.
