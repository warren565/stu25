# Stu 25

Public marketing site for [stu25.com](https://stu25.com) — a Las Vegas family-run web studio for website design, rebuilds, and repairs. Social media support is available as a secondary offering.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS

The site is static-friendly. There are no secrets, API keys, or private customer records in this repo.

Photography is stored in `public/images/` and credited in `CREDITS.md`. The photos are licensed for site use and are not portraits of the Stu 25 team or its clients.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy

### Custom domain (`stu25.com`)

`vite.config.ts` uses `base: './'`, so the same build works at a domain root and under a GitHub Pages project path such as `https://warren565.github.io/stu25/`.

### GitHub Pages

1. Push this repo to GitHub.
2. Build with `npm run build` and publish the `dist/` folder to the `gh-pages` branch.
3. The project site is served at `https://warren565.github.io/stu25/`.
4. If the site later moves to `stu25.com`, keep `base: './'` and add a `CNAME` file in `public/` containing `stu25.com` after the domain is ready.

## Contact shown on the site

- Phone: (323) 559-3526
- Email: warren@stu25.com
- Call and text links use that same number.
