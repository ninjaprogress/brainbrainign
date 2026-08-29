# CORTEX V1.1 Smoke Test Report

Automated Chromium interaction smoke tests were run against the application code with browser storage mocked because the execution environment blocks localhost browser navigation.

Verified without page errors:

- Login screen renders
- Local-mode entry renders Home
- Home contains animated knowledge graph
- Dedicated Graph view renders 20+ graph nodes from the seeded vault
- Capture modal creates a note
- Created note opens in the editor
- Search retrieves created note
- Ask CORTEX creates a grounded answer card
- Typed voice-command fallback executes `open graph`
- Theme selection changes to Midnight
- Diagnostics modal opens
- Mobile layout keeps the note index accessible instead of hiding it

JavaScript syntax validation passed for `app.js` and `service-worker.js`. The web manifest parses as valid JSON.

Not live-tested here: real Google OAuth/Drive calls (requires your Google Web Client ID and consent project) and physical microphone input (requires a real browser/device permission context). Both have explicit diagnostics/failure states in the UI.
