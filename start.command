#!/bin/bash
# Double-click in Finder to start the app and open it in your browser.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
  echo "Node.js is not installed. Get it from https://nodejs.org"; read -r; exit 1
fi
(sleep 1; open "http://localhost:4173") &
node server.mjs
