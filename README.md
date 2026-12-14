# Md Azhanuddin portfolio

Source for https://azhan-portfolio-ecru.vercel.app

- `pages/index.html` home page (edited directly)
- `cases/*.js` case-study content, rendered by `make-cases.js`
- `resume.js` résumé content
- `assets/` images, fonts and the PDF résumé
- `partials/email-dialog.html` email dialog shared by every page
- `shell.json` single-file wrapper (head, router)

Build: `npm run build` writes `public/index.html`, one self-contained file. Vercel runs the same command on every deploy.
