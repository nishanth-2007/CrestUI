# CrestUI — Open Motion Templates, Components, Shaders & UI Library

A clean web platform where users can sign up or log in (using email/username + password or Google Sign-In with a chosen username) to browse interactive scroll-driven templates, components, GPU/Canvas shaders, page sections, and dashboard UI screens — previewing every build live, viewing/copying the source code (HTML/CSS/JS, React JSX, and AI rebuild prompts), and downloading standalone `.html` files or full `.zip` project folders.

## Environment Setup

Copy `.env.example` to `.env` and fill in your credentials (also set them in Vercel Environment Variables for production):

- `DATABASE_URL` — Neon PostgreSQL pooled connection string
- `GOOGLE_CLIENT_ID` — Google Identity Services Web Client ID for **Continue with Google**

## Quick Start

```bash
npm install
npm start
```

Then open **http://127.0.0.1:3000** in your browser.

## Project Structure

- `index.html` — Landing page, guest workflow, authenticated gallery shell, and preview/code/download modal
- `login.html` / `signup.html` — Standalone authentication pages (`/login` and `/signup`)
- `css/app.css` — Dark editorial gallery and auth page styling
- `js/app.js` — Authenticated catalog loading, filtering, search, live iframe sandbox, clipboard copy, and download handlers
- `js/auth.js` — Login, signup, Google OAuth2 client flow, and username setup
- `js/zip.js` — Zero-dependency pure JavaScript CRC32 + ZIP archive generator
- `lib/db-auth.js` — PostgreSQL (TCP + Neon HTTPS fallback) session auth, rate limiting, and validation
- `api/auth/*.js` & `api/catalog.js` — Vercel serverless routes and session-gated catalog endpoints
- `api/_catalog/*.js` — Template catalog modules and HTML/ZIP project builder (served only to signed-in sessions)
- `scripts/dev-server.js` — Local Node server with path-hardened static serving, security headers, and API routing
- `vercel.json` — Clean URLs, `/api/catalog/:file` rewrite, and security headers for Vercel deployment
