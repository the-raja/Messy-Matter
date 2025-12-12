# Messy Matters — Smart Hostel Mess Feedback & Menu Viewer

Quick demo Next.js app for collecting mess feedback and showing an admin dashboard.

Run locally:

```bash
npm install
npm run dev
```

Open http://localhost:3000

Warden dashboard: http://localhost:3000/dashboard (demo password: warden123)

Features:
- Display weekly/daily menu
- Submit rating (1-5) for each meal and feedback (anonymous or named)
- Warden dashboard: average ratings, recent complaints, meal-wise comparison, and menu edit

Database (MongoDB Atlas) and Vercel
-------------------------------

This app uses the local JSON files in `data/` by default. For deployment (Vercel) or to persist data across instances, configure a MongoDB database (MongoDB Atlas) and set the following environment variables in Vercel:

- `MONGODB_URI` — your connection string (including user & password)
- `MONGODB_DB` — optional DB name (defaults to `messy-matters`)

To run locally with a DB, create a `.env.local` with:

```
MONGODB_URI=<your-connection-string>
MONGODB_DB=messy-matters
```

The app automatically falls back to `data/feedback.json` and `data/menu.json` if `MONGODB_URI` is not set.

Quick setup (MongoDB Atlas)
1. Create a free MongoDB Atlas account and a cluster.
2. Create a database user and a password.
3. Allow your IP address to access the cluster (or use 0.0.0.0/0 for quick test).
4. Get the connection string (replace <password> and <dbname>), and set `MONGODB_URI` in Vercel.
5. Use `MONGODB_DB=messy-matters` or your chosen DB name.
6. Optionally import `data/feedback.json` and `data/menu.json` into Atlas collections `feedback` and `menu` (create a single `menu` doc with `_id: "menu"` and the file body as `data`).

To import the included sample data from your machine, run:

```bash
MONGODB_URI="<your-conn>" MONGODB_DB="messy-matters" npm run import:data
```

Deploying to Vercel
1. Push to your repo and create a Vercel project.
2. In your Project Settings > Environment Variables, add `MONGODB_URI` and `MONGODB_DB`.
3. Deploy — API routes will use the DB when the env vars are present.

Notes
- The app falls back to the local `data/` files when `MONGODB_URI` is not set, so you can run locally without a DB.
- Vercel serverless functions require an external DB for persistence; local JSON files won't persist on serverless instances.

