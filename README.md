# Kareem El-Tayeb — Portfolio

A bilingual (English / Arabic), dark + light personal portfolio built with **Next.js, TypeScript & Tailwind CSS**, plus a **private content dashboard** powered by `json-server`.

- 🌗 Dark / light mode (remembers your choice)
- 🌍 English + Arabic with full RTL layout
- 🖼️ Large project showcase with **live `iframe` previews** of each site
- 🔒 Private `/dashboard` to add / edit / delete projects, experience, skills & profile
- 📦 All content lives in one file: `data/db.json`

---

## الفكرة باختصار (Arabic)

- الموقع العام يقرأ بياناتك من ملف واحد: `data/db.json`.
- لوحة التحكّم `/dashboard` خاصة بك أنت فقط، وتعمل على جهازك محليًا عبر `json-server`.
- تعدّل المحتوى محليًا ← يُحفظ في `db.json` ← ترفع التغييرات (push) ← الموقع المنشور يتحدّث تلقائيًا.
- على الموقع المنشور، لوحة التحكّم لا تستطيع الوصول إلى السيرفر المحلي، لذلك تبقى **خاصة بك**. وهناك كلمة مرور إضافية كطبقة حماية.

---

## Quick start

```bash
npm install

# Run the site AND the local content API together:
npm run studio
```

- Portfolio → http://localhost:3000
- Dashboard → http://localhost:3000/dashboard
- Content API (json-server) → http://localhost:4000

Or run them separately:

```bash
npm run dev      # Next.js only (port 3000)
npm run server   # json-server only (port 4000)
```

> The default dashboard password is `admin`. Change it by creating `.env.local`
> (copy from `.env.example`) and setting `DASHBOARD_PASSWORD`. This is a
> **server-only** secret — it is verified on the server and never shipped to the
> browser bundle.

---

## How content & the dashboard work

This project uses a **local-edit → auto-deploy** model:

```
┌─────────────┐   edit in     ┌──────────────┐   writes to   ┌─────────────┐
│  /dashboard │ ────────────▶ │  json-server │ ────────────▶ │ data/db.json│
│  (local)    │   CRUD API    │ (localhost)  │               │             │
└─────────────┘               └──────────────┘               └──────┬──────┘
                                                                     │ git push
                                                                     ▼
                                                            ┌────────────────┐
                                                            │  Vercel build  │
                                                            │ reads db.json  │
                                                            │  → live site   │
                                                            └────────────────┘
```

1. Run `npm run studio` on your machine.
2. Go to `/dashboard`, enter your password.
3. Add / edit / delete **projects, experience, skills**, or update your **profile**.
   Every change is saved straight into `data/db.json`.
4. Commit & push:
   ```bash
   git add data/db.json
   git commit -m "content: update projects"
   git push
   ```
5. Your host (e.g. Vercel) rebuilds and the public site shows the new content.

**Why this is private (two layers):**

1. **Server-side login.** `/dashboard` checks an httpOnly session cookie on the
   server. Login goes through `POST /api/login`, which compares against
   `DASHBOARD_PASSWORD` (a server-only env var — never in the browser bundle) and
   issues a signed cookie. No valid cookie → you only ever see the login screen.
2. **No write access online.** The dashboard edits content by talking to your
   local `json-server`. The deployed site has no such server, so even after
   logging in on the live URL, nothing can be written — it's inert for visitors.

Set `DASHBOARD_PASSWORD` in your host's environment variables (e.g. Vercel
project settings) to control the live login.

---

## Featured projects & live previews

In the dashboard, tick **Featured** on a project to show it as a large block at
the top of the Projects section with a **live `iframe` preview** of its site
(loaded lazily as you scroll). Add the site's URL in the **Live URL** field.

Projects without a URL still appear (in the “More Projects” grid) but show a
graceful “no live preview” placeholder instead of an iframe.

> Note: a few sites refuse to be embedded (they send `X-Frame-Options` /
> `frame-ancestors`). All of the current projects allow embedding. If you add
> one that doesn't, the preview will be blank — use the “Open in new tab” link.

---

## Project structure

```
data/
  db.json                  # ← single source of truth for all content
src/
  app/
    layout.tsx             # fonts, metadata, no-flash theme script
    page.tsx               # public portfolio (assembles all sections)
    dashboard/page.tsx     # server component: cookie check → login or dashboard
    api/login/route.ts     # verifies password, sets httpOnly session cookie
    api/logout/route.ts    # clears the session cookie
    globals.css            # Tailwind v4 theme tokens (emerald/teal), dark mode
  components/
    providers.tsx          # theme + locale (EN/AR) context
    Navbar / Hero / About / Skills / Projects / Experience / ...
    ProjectPreview.tsx     # lazy-loaded iframe in a browser frame
    dashboard/             # LoginForm, DashboardInner, Modal, fields, CRUD managers
  lib/
    data.ts                # imports db.json for the public site
    auth.ts                # server-only password + session-cookie logic
    api.ts                 # json-server client (dashboard)
    i18n.ts                # UI strings + t() helper
    types.ts               # shared TypeScript types
```

---

## Customising

- **Your photo:** add an image to `public/` and set `profile.photo` in `db.json`
  (or via the dashboard once a photo field is added). Currently the navbar/avatar
  uses your initials.
- **Accent color:** edit the CSS variables in `src/app/globals.css`
  (`--accent`, `--accent-strong`, …) for both `:root` (light) and `.dark`.
- **Default language / theme:** handled per-visitor via `localStorage`; defaults
  to English + dark.

---

## Deploy

Push the repo to GitHub and import it on **Vercel** (zero config — it's a
standard Next.js app). Set `DASHBOARD_PASSWORD` in the Vercel project settings to
control the dashboard login online. You do **not** deploy `json-server` — it's
only for local editing.

---

## Scripts

| Script           | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm run dev`    | Next.js dev server (3000)                     |
| `npm run server` | json-server on `data/db.json` (4000)          |
| `npm run studio` | Both of the above together (recommended)      |
| `npm run build`  | Production build                              |
| `npm run start`  | Serve the production build                     |

---

Built with Next.js, TypeScript & Tailwind CSS.
