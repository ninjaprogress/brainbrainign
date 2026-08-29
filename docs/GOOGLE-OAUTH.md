# Google OAuth — configure once before final deployment

End users do NOT enter a Client ID. Only the site owner does this once.

## Google Cloud

1. Create/select a Google Cloud project named CORTEX.
2. Enable **Google Drive API**.
3. Configure the Google Auth Platform / OAuth consent screen.
4. Create an OAuth Client with application type **Web application**.
5. Add these Authorized JavaScript origins while testing:
   - `http://localhost:5173`
   - `https://neuralcortex.netlify.app` (or your exact final Netlify origin)
6. Copy the Web Client ID. It looks like:
   `123456789-xxxx.apps.googleusercontent.com`
7. Open `config.js` and replace only:
   `PASTE_YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID.apps.googleusercontent.com`

Never place a Google Client Secret in this static frontend.

## Scope

CORTEX requests `drive.file`, plus basic identity scopes (`openid email profile`). It does not request full Drive access.

## Public access

For your own testing, keep the OAuth app in testing and add your Google account as a test user. Before opening the site to arbitrary Google users, complete the Google OAuth production/consent-screen requirements that apply to your project.
