# Psychophysical-Neurocosmologists

Website for the Neurocosmologicon: a unified framework joining quantum gravity, neuroscience and cosmology. Static site, no build step, deployed on Netlify.

## Structure

- index.html: landing page (volumes, field notes, author)
- photon-sphere/index.html: field note 01, with an interactive lab
- css/style.css: shared styling (matches the alyxrbytes.pro design tokens)
- js/main.js, js/photon-lab.js: scripts
- 404.html: not-found page
- netlify.toml: publish directory, headers, redirects

## Style tokens

- Fonts: Bebas Neue, Barlow Condensed, Share Tech Mono
- Colours: purple #b44fff (--v), green #00ff8c (--g)
- Effects: scanline overlay, crosshair cursor, CSS-only glitch

## Deploy on Netlify

Connect this repo in Netlify. No build command is needed. Publish directory is the repo root (set in netlify.toml).

## Local preview

    python3 -m http.server 8000

Then open http://localhost:8000
