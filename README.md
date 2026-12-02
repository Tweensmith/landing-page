# Tweensmith landing page

The landing page for Tweensmith, built from Tweensmith's own components.

## Run it

```bash
npm install
npm run dev
```

The page is served on port 5190. `npm run build` writes the finished page to `site/dist`.

## What is here

- `site/` is the page.
- `components/`, `brand/`, `tokens.json` and `categories.json` are copies of the files the page
  imports or reads from the Tweensmith kit, at the places they have there. Only the files the page uses are here.
- `pro/` holds the Tweensmith Pro components the page shows, as built, minified files, not source. They are not open
  source and not covered by the licence of this repository: all rights reserved.
- `site/public/` holds the built docs and llms.txt, which the build copies as they are, for the preview site.
  `site/preview.headers` holds their header rules; while it is here the site asks search engines not to list it.
- `netlify.toml` holds the build settings for Netlify, and `.node-version` the Node version for both hosts.

## Deploy

The build writes `site/dist`, with a `_headers` file in it: the security headers and caching rules the page
is served with, read by Cloudflare Pages and by Netlify alike.

On Cloudflare Pages, connect this repository and set:

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `site/dist` |
| Root directory | (empty) |

Pages installs the packages itself and takes the Node version from `.node-version`. Nothing else is needed: the
page has no server code and no environment variables.

On Netlify, `netlify.toml` already says all of this.

The page is developed inside the kit and written out to this repository by `site/scripts/export-repo.mjs`, which
replaces everything here. So changes are made in the kit and exported, not made here.
