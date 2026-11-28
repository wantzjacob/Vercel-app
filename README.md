# Vercel Starter

Static front end (`client/`) + Express API (`server/`), deployed on Vercel.

```
├── api/index.js        # Vercel function entry (wraps the Express app)
├── client/             # HTML, CSS, JS
├── server/server.js    # Express routes
├── package.json
└── vercel.json         # "/" -> client/index.html, "/api/*" -> Express
```

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
1. Push to GitHub.
2. In Vercel: Add New → Project → import the repo.
3. Framework Preset: **Other**. Root Directory: repo root. Leave Build Command and Output Directory empty.
4. Deploy. Visit `/` for the page and `/api/hello` for the API.
