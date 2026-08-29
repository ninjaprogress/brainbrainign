# One-Go Deployment

## A. GitHub

Upload the repository contents, not the outer ZIP folder.

## B. Netlify

Import the GitHub repository. The included `netlify.toml` automatically uses:

- Build command: `npm run build`
- Publish directory: `dist`
- Node: 20

## C. Google OAuth — owner only, once

Set this Netlify environment variable:

`GOOGLE_OAUTH_CLIENT_ID`

Value: your Google OAuth Web Client ID ending in `.apps.googleusercontent.com`.

Then redeploy once. Users never enter this ID.

For the final site URL, add the exact HTTPS origin to Google Cloud's Authorized JavaScript origins.
