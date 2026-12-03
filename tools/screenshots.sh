#!/bin/sh
# Renders the four screenshots listed in shots.json from the real game in headless Chromium.
# Needs `node serve.ts --port 8137` running, a Chromium binary in $CHROME and ffmpeg.
set -e
cd "$(dirname "$0")/.."
for pair in "1-cover-double-dose:play" "2-how-to-play:title" "3-triple-dose:triple" "4-dawn-results:end"; do
  name=${pair%%:*}; shot=${pair#*:}
  "$CHROME" --no-sandbox --hide-scrollbars --window-size=1280,800 --virtual-time-budget=1500 \
    --screenshot="/tmp/$name.png" "http://127.0.0.1:8137/?shot=$shot" 2>/dev/null
  ffmpeg -loglevel error -y -i "/tmp/$name.png" -q:v 6 "screenshots/$name.jpg"
done
ls -l screenshots
