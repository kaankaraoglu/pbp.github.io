# Pitch Black Process website

Vue 3 + Vite, built to GitHub Pages on every push to `main`.

```sh
npm ci
npm run dev
```

## Editing content

Almost everything lives in `src/data/history.js`:

- `names`: band names and their years (drives the era bar and the "As Affliction" group).
- `releases`: one entry per album, EP or single. Each time it came out is an edition (`original`, `reissue`, `withdrawn`). A reissue is a new edition, never a new release.
- `events`: everything else on the timeline (`name`, `label`, `live`, `partner`).
- `members`, `highlights` (the short bio), `collaborators`, `shows`, `links`.

Text is `{ tr, en }`. Add `unsure: true` to anything the band has not confirmed; pages show it with a `?`.

Interface labels are in `src/i18n.js`. Covers go in `public/covers/<cover>.jpg`.

To use a band photo on the home page, add it to `public/`, give `.hero` in `src/pages/Home.vue` a `background: url(/hero.jpg) center / cover`, and hide `.smoke`.
