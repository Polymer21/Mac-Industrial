# Mac-Industrial

Static landing page for Tim Hoyt, industrial maintenance contractor in Kaysville, Utah.

Astro, static output. A push to `main` deploys to GitHub Pages at [https://polymer21.github.io/Mac-Industrial/](https://polymer21.github.io/Mac-Industrial/). No custom domain yet. Colors come from `data-palette="hoyt-industrial"` in `src/styles/global.css`.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Still waiting on Tim

- Job photos. Gallery tiles keep the `[Photo placeholder: …]` captions. Drop a file in `src/assets/work/` and set `image` on the matching entry in `src/data/site.ts`.
- Years of industrial maintenance experience. The stats row still says `[YRS]`.

The contact form opens a prefilled `mailto:thoyt70@gmail.com`. It does not post to a hosted form service.
