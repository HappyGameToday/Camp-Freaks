#!/bin/bash
cd "$(dirname "$0")"
echo "Camp Freaks — starting up (first run takes a minute or two)..."
echo ""

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Please install it from https://nodejs.org, then run this again."
  read -p "Press Enter to close..."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies (first run only)..."
  npm install
fi

npx prisma generate

echo ""
echo "Starting the server. Once you see 'Ready', open http://localhost:3000 in your browser."
echo "Keep this window open while using the site. Press Ctrl+C here to stop it."
echo ""

npm run dev
