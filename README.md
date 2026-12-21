# Stu 25

Public marketing site for [stu25.com](https://stu25.com) — a Las Vegas family-run creative and tech studio specializing in web design and social media.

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

`vite.config.ts` uses `base: '/'`, which is the right setting for a custom domain and for local preview.

### GitHub Pages

1. Push this repo to GitHub.
2. If the site will live at `https://<user>.github.io/<repo>/`, set `base` in `vite.config.ts` to `/<repo>/`.
3. If the site will live on `stu25.com`, keep `base: '/'` and add a `CNAME` file in `public/` containing `stu25.com` after the domain is ready.
4. Build with `npm run build` and publish the `dist/` folder, or use a GitHub Actions Pages workflow.

## Contact shown on the site

- Phone: (323) 559-3526
- Email: warren@stu25.com
- Booking: https://calendly.com/stu25/member-portal
