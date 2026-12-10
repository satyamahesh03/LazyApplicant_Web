# Lazy Applicant download site

React and Vite website for the Lazy Applicant Chrome extension download page. The production output is static HTML, CSS, JavaScript, and assets. No backend is required.

## Develop and build

```sh
npm install
npm run dev
npm run build
```

The production site is generated in `dist/`.

The privacy page lives in `src/Privacy.jsx` and uses `/privacy` in development and on Vercel. Both pages share `index.html` and `src/main.jsx`. Vercel rewrites direct requests for `/privacy` to `index.html`, and React renders the privacy component, including on page reloads.

## Update a release

1. Put the new extension ZIP in `public/downloads/`. The ZIP must contain `manifest.json` at its top level.
2. Change `version` and `downloadPath` in `src/config.js`. Both download links and the displayed version use this file.

The current built download is `dist/downloads/lazy-applicant-1.4.38.zip`.

## Deploy on Vercel

This repository includes `vercel.json` with the Vite build command, `dist` output directory, and an explicit `/privacy` rewrite. The site uses relative asset paths and needs no environment variables.

To link this folder to a Vercel project, run `vercel link` and choose the intended project. Vercel creates `.vercel/project.json` with the real project and organization IDs; `.vercel/` stays ignored by Git. Then run `vercel` for a preview deployment or `vercel --prod` to publish. You can also import this directory in the Vercel dashboard.

Before deploying, confirm the ZIP exists in `public/downloads/` and test the download button. Do not add profile data, connection files, or credentials to this repository.
