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

Cookie note for Vercel:

- The app uses an HttpOnly cookie (`warden`) for Warden login state. In production the cookie is set with `Secure; SameSite=Lax` so it will work correctly when the app is served over HTTPS on Vercel. Local development uses an insecure cookie (no `Secure`) so you can test on `http://localhost`.

Service-role key (optional):

- If you want to perform privileged server-side operations (bypass RLS or perform admin tasks), add `SUPABASE_SERVICE_ROLE_KEY` to your Vercel environment variables and use it only in server-side code. Do NOT expose the service role key to the browser.

