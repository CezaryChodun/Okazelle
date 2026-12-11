# Okazelle

Static "coming soon" page for **okazelle.com** — a small e-commerce shop selling new,
full-value clothing at lower prices (stock from returns and shop closures), with original
tags. The shop is run by a couple and aims to make buying first- and second-hand clothing
simple and affordable.

The page is written in Polish; the code (classes, comments, file names) is in English.

## Stack

Plain static HTML, CSS and vanilla JavaScript — no build step. Fonts are loaded from
Google Fonts.

## Structure

```
index.html              # single page, lang="pl"
assets/css/styles.css   # styling and responsive rules
assets/js/main.js       # countdown to launch + small enhancements
assets/img/             # favicon, apple-touch-icon, Open Graph image
CNAME                   # custom domain (okazelle.com)
.nojekyll               # serve files as-is on GitHub Pages
```

## Launch countdown

The countdown targets **15 January 2027, 00:00 (Europe/Warsaw)** and is configured in
`index.html` via `data-target` on the `[data-countdown]` element. After that date it
switches to a "shop is open" message.

## Local preview

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment (GitHub Pages)

1. Push to `main`.
2. In the repository settings, go to **Pages** and set the source to **Deploy from a
   branch** → `main` → `/ (root)`.
3. Point the `okazelle.com` DNS records to GitHub Pages, then enable **Enforce HTTPS**
   once the certificate is issued.

The `CNAME` file in the repository root already contains `okazelle.com`.
