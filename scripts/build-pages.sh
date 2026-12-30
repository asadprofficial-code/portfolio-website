#!/usr/bin/env bash
# Bygger en statisk version för GitHub Pages till ./out
# Användning: bash scripts/build-pages.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# API-rutten kan inte exporteras statiskt: flytta undan den under bygget och lägg tillbaka efteråt
API="$ROOT/src/app/api"; PARK="$ROOT/.api-parked"
restore() { [ -d "$PARK" ] && mv "$PARK" "$API"; }
trap restore EXIT
mv "$API" "$PARK"
export GH_PAGES=1
export NEXT_PUBLIC_BUILD_DATE="${NEXT_PUBLIC_BUILD_DATE:-$(date -u +%F)}"
# Engelska artiklar: route-filer skapas bara för artiklar vars liveFrom har passerat (se src/data/enArticles.js)
node "$ROOT/scripts/article-routes.mjs" "$NEXT_PUBLIC_BUILD_DATE"
export NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH:-/portfolio-website}"
export NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://asadprofficial-code.github.io/portfolio-website}"
export NEXT_PUBLIC_GSC_VERIFICATION="${NEXT_PUBLIC_GSC_VERIFICATION:-}"
export NEXT_PUBLIC_FORM_ENDPOINT="${NEXT_PUBLIC_FORM_ENDPOINT:-https://formsubmit.co/ajax/asadprofficial@gmail.com}"
(cd "$ROOT" && rm -rf .next out && npx next build)
touch "$ROOT/out/.nojekyll"          # annars ignorerar GitHub Pages mappen _next
# Gamla .html-adresser → nya sidor (meta refresh + canonical)
declare -A OLD=(
  [services.html]=sv-se/tjanster/ [shopify-development.html]=sv-se/tjanster/webbdesign/
  [web-development.html]=sv-se/tjanster/webbdesign/ [seo.html]=sv-se/tjanster/seo/
  [social-media-marketing.html]=sv-se/tjanster/ [content-writing.html]=sv-se/tjanster/seo/
  [ecommerce-optimization.html]=sv-se/tjanster/webbdesign/ [portfolio.html]=sv-se/referenser/
  [tjanster/shopify-utveckling/index.html]=sv-se/tjanster/webbdesign/ [tjanster/webbutveckling/index.html]=sv-se/tjanster/webbdesign/
  [tjanster/e-handelsoptimering/index.html]=sv-se/tjanster/webbdesign/ [tjanster/innehall/index.html]=sv-se/tjanster/seo/
  [tjanster/sociala-medier/index.html]=sv-se/tjanster/ [tjanster/e-handel/index.html]=sv-se/tjanster/webbdesign/
  [about.html]=sv-se/om-oss/ [blog.html]=sv-se/
)
redirect() { # $1 = fil under out, $2 = mål (utan basadress), $3 = lang
  local to="$NEXT_PUBLIC_SITE_URL/$2"
  mkdir -p "$ROOT/out/$(dirname "$1")"
  printf '<!DOCTYPE html><html lang="%s"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="%s"><meta http-equiv="refresh" content="0; url=%s"></head><body><a href="%s">%s</a></body></html>\n' "$3" "$to" "$to" "$to" "$to" > "$ROOT/out/$1"
}
# Svenska låg förut i roten: varje gammal svensk adress pekar på samma sida i /sv-se (startsidan är nu den engelska för hela världen).
(cd "$ROOT/out/sv-se" && find . -mindepth 2 -name index.html | sed 's|^\./||') | while read -r f; do
  rel="${f%index.html}"; [ -e "$ROOT/out/$f" ] || redirect "$f" "sv-se/$rel" sv
done
for f in "${!OLD[@]}"; do redirect "$f" "${OLD[$f]}" sv; done
# team.html ledde förut till sv-se/om-oss. Den togs bort 30 dec 2026: GitHub Pages visade team.html i stället för den engelska teamsidan /team/.
# Rätt lang-attribut i den statiska HTML:en: roten är engelska, övriga mappar sitt eget språk
for pair in "sv-se:sv" "en-gb:en-GB" "en-us:en-US" "en-ca:en-CA"; do
  dir="${pair%%:*}"; lang="${pair##*:}"
  [ -d "$ROOT/out/$dir" ] && find "$ROOT/out/$dir" -name '*.html' -exec sed -i "s/<html lang=\"en\"/<html lang=\"$lang\"/" {} +
done
echo "Klart: ./out"
