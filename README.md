# NetCore Technologies website

React 18 + React Router 6 + Vite. Rebuilt from the compiled bundle.

## Run
    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

## Structure
- `src/data.js`        all copy: contact details, services, packages, AMC table, workflow
- `src/pages/`         Home, About, Services (?s=<id> tabs), Contact (FormSubmit form)
- `src/components/`    Header (services dropdown), Footer, hero canvas animation, shared sections
- `src/styles.css`     original stylesheet
- `public/`            logos, favicon, `_redirects` (SPA fallback for Netlify/Cloudflare Pages)

## Notes
- The original referenced `/hero.mp4`, which was not in the zip. The hero falls back to the
  canvas animation; drop a file at `public/hero.mp4` to layer a video behind it.
- The contact form posts to formsubmit.co. The first submission sends an activation email
  to the address in `src/data.js`.
