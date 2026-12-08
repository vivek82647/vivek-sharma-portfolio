# Vivek Sharma — Portfolio

A responsive personal portfolio built with Next.js, React, TypeScript and custom CSS. The design follows the approved navy, white and purple visual direction, with a real portrait cutout, selected project cards, detailed project modals, experience, skills, achievements, contact links and an astronaut-inspired 404 page.

## Requirements
- Node.js 20 LTS or newer (includes npm)

## Run locally (Windows PowerShell)
1. Install Node.js LTS from https://nodejs.org/en/download
2. Close and reopen PowerShell. Confirm `node -v` and `npm -v` both show versions.
3. In this folder run:

```powershell
npm install
npm run dev
```

4. Open http://localhost:3000

## Production build
```powershell
npm run build
npm run start
```

## Content notes
- The hero and About sections use the supplied original portrait cutout.
- The bundled `public/resume.pdf` is the supplied resume.
- Project descriptions are based on the resume and accessible repository READMEs. Projects without a verified public repository are shown without fabricated source links.
- Additional GitHub repositories are listed by name and link only where repository documentation was not available.
- Update contact details, availability and project status before public deployment if they change.

## Deploy
Import the repository into Vercel and use the default Next.js build settings.
