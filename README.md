# passportdetective.com

The website for **Passport Detective: Geography** (called World Wise until 20 Dec 2026), by JeffNet Ltd.

Plain static HTML, CSS and a little JavaScript: no build step. GitHub Pages serves the `docs/` folder on the `main` branch at https://passportdetective.com.

| Page | File |
|---|---|
| Home, with a playable case (Morocco) | `docs/index.html`, `docs/assets/case.js` |
| Privacy policy (needed for the Google Play listing) | `docs/privacy.html` |
| Support | `docs/support.html` |
| Press kit | `docs/press.html`, files in `docs/assets/press/` |
| Not found | `docs/404.html` |

Styles: `docs/assets/site.css`. The look is the game's Airmail identity (see the game repo's `docs/DESIGN.md` §8 and this repo's `DESIGN.md`).

## Preview locally

```sh
cd docs && python -m http.server 8123
```

Then open http://127.0.0.1:8123/.

## Where things come from

- Screenshots and exhibit cards: the game repo's `ads/public/capture/` (re-encoded to WebP).
- Map: the game's engraved atlas (`src/data/engraved-map.generated.svg`, Natural Earth, public domain).
- Fonts: Big Shoulders Display, Atkinson Hyperlegible, Courier Prime (SIL OFL), self-hosted.
- `docs/assets/img/og.png`, the icon PNGs and the press wordmark were rendered from the logo and exhibits with headless Chromium.

## When the game went live on Google Play (done 20 Dec 2026)

1. Replace each "Coming soon to Google Play" slip with Google's official badge (unmodified), linked to the listing, and add Google's trademark line to the footer.
2. Update the fact sheet in `press.html` and the JSON-LD in `index.html`.
3. Check the privacy policy still matches what the app does (ads, consent, purchases).

## Custom domain

`docs/CNAME` holds `passportdetective.com`. At the domain registrar (names.co.uk):

- `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `AAAA` records for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
- `CNAME` for `www`: `jeffnet-ltd.github.io`

Then in the repo's Settings › Pages: source "Deploy from a branch", `main` / `docs`, custom domain `passportdetective.com`, and tick Enforce HTTPS once the certificate is issued.
