# Seeker Lab Notes

Engineering blog on gimbal stabilization and control, by Salim Eskil.
Built with [Astro](https://astro.build): Markdown/MDX posts, KaTeX math, Shiki code
highlighting (MATLAB, Python, C), inline SVG diagrams, RSS, sitemap and per-post SEO meta.
English at `/`, Turkish at `/tr/`.

## Run it on your computer

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

## Where things live

| What | Where |
|---|---|
| Site name, email, YouTube, Fiverr, Giscus, analytics | `src/consts.ts` |
| Menu and button text, English and Turkish | `src/i18n.ts` |
| Articles | `src/content/posts/en/*.mdx` and `src/content/posts/tr/*.mdx` |
| Page text (home, about, work with me, demos, videos) | `src/views/*.astro` |
| Colors (light by default, dark when the reader's system is dark) | `src/styles/global.css` |
| Fonts (Source Serif 4, Inter, DejaVu Sans Mono; latin + Turkish letters) | `src/styles/fonts.css` |
| PID demo | `src/components/PidDemo.astro` |
| Diagrams | `src/components/diagrams/` |
| Photo, share image, favicon | `public/` |
| Publishing to GitHub Pages | `.github/workflows/deploy.yml` |

## Writing an article

Create `src/content/posts/en/my-article.mdx`:

```yaml
---
title: "PID for gimbals: rate loop inside a position loop"
description: "One or two sentences for search results and link previews."
lang: en
translationKey: pid-cascade        # same key in the Turkish file links the two
urlSlug: pid-for-gimbals           # URL: /articles/pid-for-gimbals/
date: 2027-01-10
tags: ["PID", "cascade"]
video: Jo0RasbRtlc                 # YouTube ID shown at the end
videoTitle: "How a Gimbal Keeps a Camera Perfectly Still"
draft: true                        # false once Salim approves the article
---
```

Math: `$G(s) = 1/(Js^2+bs)$` inline, `$$ ... $$` for display.
Code: fenced blocks with `matlab`, `python` or `c`.
Components: `import KeyTakeaways from '../../../components/KeyTakeaways.astro'`.
Downloads (`.m`, `.slx`, `.py`): put them in `public/files/` and link `/files/name.slx`.

The Turkish version goes in `src/content/posts/tr/` with `lang: tr` and the same
`translationKey` and `urlSlug`. The language switch then jumps between the two.

`sample: true` marks a layout sample post (shows a banner). The original sample has
been removed; the field is kept for future test posts.

## Publish for free on GitHub Pages

The site will live at `https://<username>.github.io`, where `<username>` is your GitHub
user name. Everything is free. You only do steps 1 to 3 once.

1. **Make a GitHub account** at https://github.com/signup if you have none.
2. **Make the repository.** Top right **+** → **New repository**.
   - Repository name: exactly `<username>.github.io` (your user name, all lower case,
     for example `yourname.github.io`). This name is what gives you the short address.
   - Visibility: **Public** (free GitHub Pages needs a public repository).
   - Leave "Add a README" and the other boxes off. Press **Create repository**.
3. **Turn on Pages.** In the new repository: **Settings** → **Pages** →
   under "Build and deployment", Source: **GitHub Actions**.
4. **Upload the site.** Install Git (https://git-scm.com) and run this inside this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "First version of Seeker Lab Notes"
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```

   The first push asks you to sign in to GitHub in the browser. `.gitignore` already keeps
   `node_modules`, `dist` and `dist-preview` out.
5. **Wait about two minutes.** The **Actions** tab shows "Deploy to GitHub Pages"
   running. When it turns green, the site is at `https://<username>.github.io`.

From then on, publishing is: change files, then

```bash
git add .
git commit -m "What changed"
git push
```

and the site updates by itself. The workflow is `.github/workflows/deploy.yml`.
It also fills in the site address for the sitemap, RSS and share links, so there is
nothing to edit by hand.

### Publishing a new article

Articles with `draft: true` never appear on the real site. When Salim has approved one,
change it to `draft: false` in both the English and the Turkish file, then push.

### Later: own domain

Buy the domain yourself (for example `seekerlab.dev`). In the repository:
**Settings** → **Pages** → **Custom domain**, type the domain, and follow GitHub's DNS
steps at your domain seller. Then change `SITE_URL` in `.github/workflows/deploy.yml`
to `https://your-domain` and push.

### Another free option: Cloudflare Pages

Same repository. In the Cloudflare dashboard: Workers & Pages → Create → Pages →
Connect to Git → pick the repository. Framework preset **Astro**, build command
`npm run build`, output folder `dist`, environment variables `NODE_VERSION` = `22` and
`SITE_URL` = the `https://….pages.dev` address Cloudflare gives you.

## Comments (optional)

Giscus uses GitHub Discussions. Turn on Discussions in a public repo, open
https://giscus.app, and copy the repo, repo ID, category and category ID into `giscus`
in `src/consts.ts`.

## Preview build

`npm run build:artifact` makes `dist-preview/`, a version with one `.html` file per page
and relative links, so the whole site can be clicked through from any folder.
It is only for previews; the real site is `npm run build`.
