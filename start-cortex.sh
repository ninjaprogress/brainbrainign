#!/usr/bin/env sh
set -eu
npm run build
( sleep 1; printf '\nOpen http://localhost:5173 in Chrome/Edge.\n' ) &
python3 -m http.server 5173 -d dist
