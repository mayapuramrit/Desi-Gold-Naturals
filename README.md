# Desi Gold Naturals – Mayapur Amrit Ghee

A React + Vite storefront prepared for static hosting on Cloudflare Pages.

## Local preview

Requirements: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The generated website is in `dist/`.

## Deploy to Cloudflare Pages

1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
3. Choose the GitHub repository.
4. Set production branch to `main`, build command to `npm run build`, and build output directory to `dist`.
5. Deploy. Cloudflare will assign a free `*.pages.dev` address.

No Gemini API key is referenced by the current storefront code paths inspected for deployment. Do not upload real API keys or passwords to GitHub.

## Custom domain

A custom `.com` domain is normally a paid registration. After registering one, add it under the Pages project **Custom domains** and follow Cloudflare's DNS instructions. The free `pages.dev` address can remain available alongside it.
