# SarpaSaathi — Coexistence Begins with Understanding

**SarpaSaathi** is a conservation-focused, safety-first Indian snake awareness, preliminary identification, verified wildlife rescuer directory, and offline-ready emergency first-aid Progressive Web Application (PWA).

> **Important Medical & Safety Notice:** AI-assisted identification provides preliminary guidance only and does **not** replace expert herpetological confirmation. In any suspected snakebite emergency, move away safely, keep the affected person calm and still, and seek immediate hospital medical care (call **112** or **108** in India).

---

## Key Capabilities

- **Snakebite Emergency First-Aid (Offline Ready):** Works without login or network access via Workbox service-worker precaching, bilingual English/Hindi toggles, direct `tel:112` calling, and clear Do / Do Not steps.
- **Preliminary AI Snake Identification:** Server-side inference via `/api/identify` using `@google/genai` (`gemini-4-hydrogen`) behind an extensible `SnakeClassifierProvider` abstraction, strict JSON schema validation (`zod`), safety guardrails, uncertainty handling, and binomial matching against the verified species catalog.
- **Verified Indian Snake Encyclopedia:** Initial curated 17-species dataset with 20 structured scientific attributes, bilingual common names, offline bookmarking, and `"Information not yet verified."` handling for incomplete entries.
- **Verified Wildlife Rescuer & Hospital Directory:** Interactive Leaflet + OpenStreetMap directory with voluntary geolocation, strict separation of clearly marked `DEMO DATA` samples from administrator-verified Firestore listings, rescuer verification applications, and a gated Rescuer Portal.
- **Snake Learning Academy & Citizen Sightings:** Interactive lessons, graded assessment quiz with coexistence certificate, Myth Buster reference, and privacy-protecting citizen sighting submission (exact coordinates saved strictly in a private subcollection readable only by owner/admin).
- **Installable PWA:** Full Web App Manifest, PNG/SVG icons (192x192, 512x512, maskable, Apple touch icon), offline indicator, and in-app install button / iOS instructions.

---

## Project Architecture

- `src/App.tsx` — Root state coordinator, navigation shell (desktop 3-zone header + 5-tab mobile bar), Firebase Auth & Firestore sync, offline persistence.
- `src/views/*` — Modular screen views (`HomeAndOnboardingViews`, `IdentifyViews`, `EncyclopediaAndEducationViews`, `RescueAndMapViews`, `ProfileAndAdminViews`).
- `src/server/identifyService.ts` — `SnakeClassifierProvider` interface + Gemini multimodal preliminary classifier + Zod schema validation.
- `server.ts` — Express server serving `/api/health`, `/api/identify` (with IP rate limiting and security headers), and Vite middleware / built `dist/`.
- `api/identify.ts` & `api/health.ts` + `vercel.json` — Vercel Serverless Function compatibility.
- `firestore.rules` & `firebase-blueprint.json` — Role-protected Firestore security rules (bootstrapped admin email, verified email checks, private sighting subcollection).

---

## Environment Variables

Copy `.env.example` to `.env` for local development (never commit `.env` or API secrets):

```bash
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
ADMIN_BOOTSTRAP_EMAIL="wildlifematters05@gmail.com"
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npm run lint        # TypeScript type-checking
npm run lint:rules  # Firebase security-rules ESLint validation
npm run build       # Production Vite + PWA bundle
```

---

## Firebase Setup & Admin Verification

1. Firebase client config lives in `firebase-applet-config.json`.
2. Firestore security rules live in `firestore.rules`. To bootstrap administrators, either sign in with the configured bootstrap admin email (`wildlifematters05@gmail.com`) or add a document `/adminUsers/{uid}` via Firebase Console.
3. Add your local, preview, and production Vercel domains under **Firebase Console → Authentication → Settings → Authorized domains** for Google Sign-In popups.

---

## Deploying to Vercel via GitHub

1. Push this repository to GitHub (`.gitignore` excludes `node_modules`, `dist`, `.env`).
2. Import the repository in **Vercel**.
3. Set Environment Variables in Vercel Project Settings:
   - `GEMINI_API_KEY` (required for `/api/identify`)
   - `ADMIN_BOOTSTRAP_EMAIL` (optional override, defaults to `wildlifematters05@gmail.com`)
4. Vercel builds using `npm run build` (`dist/`), serves `api/identify.ts` and `api/health.ts` as serverless endpoints, and routes SPA paths cleanly via `vercel.json`.

---

## Troubleshooting

- **AI Identification returns "Not configured":** Ensure `GEMINI_API_KEY` is set in your server environment or Vercel Environment Variables and restart the server.
- **Google Sign-In fails on custom domain:** Verify your deployment domain is added to **Firebase Auth → Authorized domains** and browser popups are permitted.
- **Live directory shows 0 items when Demo Mode is off:** By design, live verified directories only show administrator-approved Firestore documents (`verificationStatus == 'verified'`, `isDemo != true`). Sign in as an admin to approve applications or add verified hospital/species records.
