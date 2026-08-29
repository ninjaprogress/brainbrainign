# CORTEX — GitHub + Netlify Ready

CORTEX is a local-first, installable second-brain web app. The public Netlify URL may be `neuralcortex.netlify.app`; the product name inside the app remains **CORTEX**.

## Core features

- Animated knowledge graph on Home + dedicated Graph view
- Notes, tags, backlinks, related notes, checkpoints
- Quick capture and command palette
- Voice notes with microphone recording, playback and live transcript when supported
- Voice commands with typed fallback
- Search and locally grounded Ask Cortex with sources
- Projects, tasks, daily notes, timeline and resurfacing
- Built-in themes + custom user themes
- IndexedDB local-first vault and offline PWA
- Installable from browser on Windows, macOS, Linux and Android
- Google Drive vault sync using `drive.file`
- JSON export/import and diagnostics

## One-time owner setup

Normal users do **not** configure OAuth. The site owner configures it once.

1. Create a Google OAuth **Web application** client for CORTEX and enable Google Drive API.
2. Add your final origin, e.g. `https://neuralcortex.netlify.app`, to Authorized JavaScript origins.
3. In Netlify → Site configuration → Environment variables, create:

   `GOOGLE_OAUTH_CLIENT_ID = your-client-id.apps.googleusercontent.com`

4. Trigger one production deploy.

After this, users only see **Continue with Google** or **Use CORTEX offline**.

## GitHub → Netlify

1. Extract this ZIP.
2. Create an empty GitHub repository.
3. Upload/push the **contents of this folder** to the repository root.
4. In Netlify choose **Add new project → Import an existing project → GitHub**.
5. Select the repository. `netlify.toml` already defines build command and publish directory.
6. Add the Google Client ID environment variable once, then deploy.

Netlify runs `npm run build` and publishes `dist/` automatically.

## Local test before spending another Netlify deploy

```bash
npm run validate
npm run build
python -m http.server 5173 -d dist
```

Open `http://localhost:5173` in Chrome/Edge. Test Settings → Diagnostics → Test microphone now, then Capture → Voice.

For local Google login, run the build with the client ID in your shell environment before `npm run build`.

## Security notes

- Never put a Google **Client Secret** in this repository or browser app.
- OAuth access tokens are not intentionally persisted in `localStorage`.
- Google Drive sync uses the narrower `drive.file` scope.
- CORTEX remains usable locally when Google is unavailable.
