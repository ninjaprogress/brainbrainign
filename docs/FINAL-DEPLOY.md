# One final Netlify deployment

The goal is to avoid wasting more Netlify deploys.

## 1. Test locally first

Run the included launcher and use **Use CORTEX locally**.

Verify:

- Home graph appears and moves
- Full Graph opens
- Create/edit a note
- `[[Backlink]]` appears
- Search returns the note
- Ask CORTEX returns an answer + source
- Voice button opens the voice command panel
- Typed voice-command fallback executes `open graph`
- On a supported browser, microphone permission works
- Capture → Voice records audio
- Themes switch
- Create a custom theme
- Projects and tasks work
- Settings → Diagnostics shows expected capability status
- Install page appears

## 2. Configure Google OAuth

Follow `GOOGLE-OAUTH.md` and put the Client ID into `config.js`.

## 3. Test Google locally

Ensure `http://localhost:5173` is an Authorized JavaScript origin in the OAuth client.

Connect Google → grant Drive permission → create a note → press Sync.

Look in Google Drive for:

```
CORTEX/
  cortex-vault.json
  attachments/
```

## 4. Add final Netlify origin

Use:

`https://neuralcortex.netlify.app`

as an Authorized JavaScript origin if that is the exact final URL.

## 5. Deploy once

Deploy the **contents** of the `CORTEX-V1.1-FINAL` folder.

There is no build command.

Netlify settings:

- Build command: empty
- Publish directory: `.`

## 6. Post-deploy check

Open the final HTTPS URL and run Settings → **System diagnostics** before sharing it.
