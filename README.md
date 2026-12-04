# Rakeezah IT — Phase 1

A bilingual Arabic/English Next.js website prepared for static deployment on Cloudflare Pages.

## Requirements
- Windows 10/11
- Node.js 20 LTS (recommended)
- npm

## Run locally on Windows
1. Extract this ZIP.
2. Open the `rakeezah-it` folder (the folder containing `package.json`).
3. Click the File Explorer address bar, type `cmd`, and press Enter.
4. Run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000

## Deploy to Cloudflare Pages (free pages.dev subdomain)
1. Create a GitHub repository.
2. Upload the CONTENTS of the `rakeezah-it` folder to the repository root. The repository root should contain `package.json`, `app/`, and `next.config.mjs`.
3. Sign in to Cloudflare and open **Workers & Pages**.
4. Create a Pages project and connect the GitHub repository.
5. Use these build settings:
   - Framework preset: **Next.js (Static HTML Export)**
   - Production branch: `main`
   - Build command: `npx next build`
   - Build output directory: `out`
6. Deploy. Cloudflare will provide a public address under `pages.dev`. Choose the project name `rakeezah-it` if it is available.

## Important before public launch
This is a front-end MVP prototype:
- The assessment form does not send or save submissions.
- The admin page at `/admin` has no authentication and displays sample data only. Do not use it for real customer or business information; protect it or remove it before launch.
- There is no database, authentication, server-side validation, or role-based access control.
- Do not collect real customer passwords, payment details, or confidential infrastructure information in this version.

For a business site that only displays information, Cloudflare Pages static hosting is a suitable starting point. Add a secure backend and database before handling real requests.
