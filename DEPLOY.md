# ManageSystems — Hostinger Deployment Guide
## managesystems.in · Venue Management SaaS Platform

---

## Architecture for Demo (Hostinger Static Hosting)

```
managesystems.in  (Hostinger)
      │
      └── React SPA (dist/ folder)
            └── mockApi.ts handles all data locally
                No backend needed for demo
```

## Architecture for Production (when API is ready)

```
managesystems.in  (Hostinger)        api.managesystems.in or VPS
      │                                        │
      └── React SPA          ──────►   Spring Boot :8081
            └── axiosConfig.ts          └── MySQL DB
```

---

## Step 1 — Build the project

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Output is in the dist/ folder
```

---

## Step 2 — Copy .htaccess into public/ BEFORE building

Hostinger uses Apache. The `.htaccess` file in this repo must be in your
`public/` folder so Vite copies it to `dist/` automatically:

```bash
cp .htaccess public/.htaccess
npm run build
```

Verify it's there after build:
```bash
ls dist/.htaccess   # should exist
```

---

## Step 3 — Upload to Hostinger

### Option A: File Manager (easiest)
1. Log in to hPanel → **File Manager**
2. Navigate to `public_html/`
3. Delete existing files (or backup first)
4. Upload the entire contents of `dist/` (not the folder itself — the files inside)
5. Make sure `.htaccess` is at `public_html/.htaccess`

### Option B: FTP (FileZilla)
```
Host:     ftp.managesystems.in  (or your Hostinger FTP host)
Username: your Hostinger FTP username
Password: your Hostinger FTP password
Port:     21
```
Upload all contents of `dist/` → `public_html/`

### Option C: Git deploy (Hostinger supports this)
1. hPanel → **Git** → connect your repo
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Push to trigger auto-deploy

---

## Step 4 — Verify routing works

Visit these URLs — all should load the React app (not a 404):
- https://managesystems.in/
- https://managesystems.in/login
- https://managesystems.in/dashboard
- https://managesystems.in/venue-services/venues

If you get 404 on page refresh, the `.htaccess` is not in place — check Step 2.

---

## Step 5 — Domain & SSL on Hostinger

1. hPanel → **Domains** → verify `managesystems.in` points to your hosting
2. hPanel → **SSL** → enable **Free SSL (Let's Encrypt)**
3. Enable **Force HTTPS** redirect

---

## Switching from Demo → Production API

When your Spring Boot API is ready:

### 1. In each React file, change ONE import line:

| File | Change |
|---|---|
| `AuthForm.tsx` | `mockApi` → `axiosConfig` |
| `SetupWizard.tsx` | `mockApi` → `axiosConfig` |
| `Dashboard.tsx` | `mockApi` → `axiosConfig` |
| `VenueServices.tsx` | `mockApi` → `axiosConfig` |

```ts
// FROM (demo):
import api from "../api/mockApi";

// TO (production):
import api from "../api/axiosConfig";
```

### 2. Create `src/api/axiosConfig.ts`:

```ts
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_GATEWAY_API_BASE, // "/api"
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("ms_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
```

### 3. Set `.env` for production:

```env
VITE_GATEWAY_API_BASE=/api
```

### 4. Update nginx on your VPS to proxy `/api` to Spring Boot:

```nginx
location /api/ {
  proxy_pass http://localhost:8081;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

---

## Demo credentials (while in mock mode)

| Field    | Value         |
|----------|---------------|
| Email    | any@email.com |
| Password | `demo1234`    |
| OTP code | `482910`      |

---

## File structure after build

```
dist/
├── index.html          ← single entry point for all routes
├── .htaccess           ← Apache SPA routing (critical for Hostinger)
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
```

---

## Checklist before going live

- [ ] `public/.htaccess` exists before `npm run build`
- [ ] All contents of `dist/` uploaded to `public_html/`
- [ ] SSL enabled on Hostinger hPanel
- [ ] Visit `/dashboard` directly — no 404
- [ ] Test login with `demo1234`
- [ ] Test venue add/edit/delete — all work with mock data
