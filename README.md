# mazmaz.studio

Monorepo for the mazmaz studio site:

- `angular/`: the frontend. Today it is the coming-soon vcard on GitHub Pages; it becomes the Angular SSR site.
- `craftcms/`: Craft CMS 5.12, headless, seeded from the ynm.studio database (ADR 0003). Local dev runs in DDEV from the repo root.
- `docs/`: concept, plan, runbook and decision log. Start with `docs/GETSTARTED.md`.

## Coming-soon (angular/)

A full-screen pattern of the word "maz" set in ABC Schengen Variable; the pair of cells nearest the pointer is pushed to bold + extended with a radial falloff.

Stack: Angular 22 (zoneless, prerendered static output), Tailwind 4, motion.

```sh
cd angular
npm install
npm start        # http://localhost:4200
npm test
npm run build    # static site in angular/dist/mazmaz/browser
```

Pushing to `main` with changes under `angular/` (or to the workflow) runs `.github/workflows/deploy.yml`, which builds `angular/` and publishes `angular/dist/mazmaz/browser` to GitHub Pages at https://www.mazmaz.studio/. The custom domain lives in `angular/public/CNAME` (`www.mazmaz.studio` is the primary host; the apex redirects to it); Pages source is "GitHub Actions".

To move the site elsewhere temporarily, pass `--base-href /<folder>/` to the build in the workflow and point the absolute URLs in `angular/src/index.html` (canonical, og:url, og:image, twitter:image) at the new address.

### Font

`angular/public/fonts/ABCSchengenVariable-maz.woff2` is ABC Schengen Variable cut down to m, a and z with every axis kept (wght 200–1000, wdth 100–125, slnt -12–0): the grid and the mark need nothing else. It is still cut from the **trial** font; once the licence is bought, rebuild it from the licensed TTF with `sh scripts/subset-schengen.sh path/to/font.ttf` in `angular/` (needs `pip install fonttools brotli`).

## Craft CMS (craftcms/)

```sh
ddev start                 # https://mazmaz.ddev.site, control panel at /admin
ddev craft up              # migrations + project config
```

`craftcms/.env`, `craftcms/auth.json` and `craftcms/config/license.key` are not in git (this repo is public); `craftcms/.env.example` lists the keys. Media lives in `craftcms/web/media` (not in git) until the Servd asset platform takes over. If `*.ddev.site` does not resolve on your network, DDEV needs a hosts entry: `sudo ddev hostname mazmaz.ddev.site 127.0.0.1`.

## DNS

The domain points at GitHub Pages with these records:

| Host | Type  | Value                    |
| ---- | ----- | ------------------------ |
| @    | A     | 185.199.108.153          |
| @    | A     | 185.199.109.153          |
| @    | A     | 185.199.110.153          |
| @    | A     | 185.199.111.153          |
| @    | AAAA  | 2606:50c0:8000::153      |
| @    | AAAA  | 2606:50c0:8001::153      |
| @    | AAAA  | 2606:50c0:8002::153      |
| @    | AAAA  | 2606:50c0:8003::153      |
| www  | CNAME | denisyilmaz.github.io    |

The AAAA records are optional (IPv6). Remove any existing A/AAAA/CNAME records for @ and www first.
