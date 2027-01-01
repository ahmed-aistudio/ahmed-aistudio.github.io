#!/bin/sh
# publish.sh <source> <target> <address>: prepares the website for GitLab Pages
set -e
SRC=$1; OUT=$2; URL=${3%/}
# GitLab may first offer a long temporary address; the pages always name the short one
case "$URL" in *.gitlab.io*) URL=https://ahmed-aistudio.gitlab.io;; esac
rm -rf "$OUT"; mkdir -p "$OUT"
for f in index.html 404.html robots.txt sitemap.xml admin assets content en uploads; do cp -R "$SRC/$f" "$OUT/"; done
for f in "$SRC"/*.png "$SRC"/*.jpg; do [ -f "$f" ] && cp "$f" "$OUT/"; done
# the public address inside the pages follows the place they are served from
[ -n "$URL" ] && find "$OUT" \( -name '*.html' -o -name '*.xml' -o -name 'robots.txt' \) -exec sed -i "s#https://ahmed-aistudio.github.io#$URL#g" {} +
# light copies for pictures that were added from the control panel
if command -v cwebp >/dev/null && command -v jq >/dev/null; then
  mkdir -p "$OUT/uploads/s"
  for f in "$OUT"/uploads/*.webp "$OUT"/uploads/*.jpg "$OUT"/uploads/*.jpeg "$OUT"/uploads/*.png; do
    [ -f "$f" ] || continue
    n=$(basename "$f"); s="$OUT/uploads/s/${n%.*}.webp"
    case "$n" in sy-logo.webp|sy-logo-frame.webp) continue;; esac
    jq -e --arg n "$n" 'index($n)' "$OUT/content/small.json" >/dev/null && continue
    [ "$(wc -c < "$f")" -gt 90000 ] || continue
    if cwebp -quiet -q 74 -resize 720 0 "$f" -o "$s" && [ "$(wc -c < "$s")" -lt "$(wc -c < "$f")" ]; then
      jq -c --arg n "$n" '. + [$n]' "$OUT/content/small.json" > /tmp/small.json && mv /tmp/small.json "$OUT/content/small.json"
    else rm -f "$s"; fi
  done
fi
# ready-made compressed copies, so text files travel lighter
find "$OUT" \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.json' -o -name '*.xml' \) -exec gzip -9 -k -f {} \;
echo "ready: $(find "$OUT" -type f | wc -l) files, $(du -sh "$OUT" | cut -f1)"
