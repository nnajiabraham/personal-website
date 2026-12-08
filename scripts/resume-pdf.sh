#!/usr/bin/env bash
# Prints /resume/ from a fresh build to public/abraham-nnaji-resume.pdf, then rebuilds so dist carries it.
# Run after any change to src/content/resume.ts. Needs Google Chrome (or CHROME=/path/to/chrome).
set -euo pipefail

PNPM=${PNPM:-pnpm}
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
PORT=4199
OUT=public/abraham-nnaji-resume.pdf

$PNPM build >/dev/null
$PNPM exec vite preview --port $PORT --strictPort >/dev/null 2>&1 &
server=$!
trap 'kill $server 2>/dev/null || true' EXIT
until curl -sf "http://localhost:$PORT/resume/" >/dev/null; do sleep 0.3; done

"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "http://localhost:$PORT/resume/" 2>/dev/null
kill $server
wait $server 2>/dev/null || true
$PNPM build >/dev/null
echo "wrote $OUT"
