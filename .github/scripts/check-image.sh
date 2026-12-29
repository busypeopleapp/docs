#!/usr/bin/env bash
# Runs an image of the site as it is deployed (read-only, no privilege) and
# checks what it serves: both languages, the address built in, the search, the
# lists of help pages, redirects, caches and the 404 page.
#
# usage: check-image.sh <image> <site address, without a trailing slash>
set -euo pipefail

image=$1
site=$2
dir=$(mktemp -d)
id=$(docker run --rm -d --read-only --tmpfs /tmp --cap-drop ALL \
	--security-opt no-new-privileges:true -p 127.0.0.1::8080 "$image")
trap 'docker stop "$id" >/dev/null; rm -r "$dir"' EXIT
base=http://$(docker port "$id" 8080/tcp | head -n 1)

failed=0
fail() {
	echo "$1" >&2
	failed=1
}
# Asks for the path $1, whose status must be $2.
get() {
	local code
	code=$(curl -sS -o "$dir/body" -D "$dir/headers" -w '%{http_code}' "$base$1") || code=none
	[ "$code" = "$2" ] || fail "$1 answers $code, not $2"
}
header() { grep -qiE "^$1: $2"$'\r?$' "$dir/headers" || fail "$3: no header $1: $2"; }
body() { grep -qF -- "$1" "$dir/body" || fail "$2: lacks $1"; }

curl -sS --retry 20 --retry-delay 1 --retry-all-errors -o /dev/null "$base/healthz" 2>/dev/null
for lang in en fr; do
	get "/$lang/" 200
	header Cache-Control no-cache "/$lang/"
	header X-Content-Type-Options nosniff "/$lang/"
	body "<html lang=\"$lang\"" "/$lang/"
	body "rel=\"canonical\" href=\"$site/$lang/\"" "/$lang/"
	body '"@type":"WebSite"' "/$lang/" # the site's name for search engines
	body "href=\"https://busypeople.app/$lang/\"" "/$lang/" # the main site
	get "/$lang/help-pages.json" 200
	header Access-Control-Allow-Origin '\*' "/$lang/help-pages.json"
	body "\"$site/$lang/" "/$lang/help-pages.json"
done
get / 200 # sends to the reader's language
header Cache-Control no-cache /
body 'data-languages="en fr"' /
body 'href="/fr/"' /
body '"@type":"WebSite"' /
get /en 308
get /en/server/deploy/web-app/ 200 # a synchronized README
get /install.sh 200
header Content-Type 'text/plain; charset=utf-8' /install.sh
get /pagefind/pagefind.js 200
header Cache-Control no-cache /pagefind/pagefind.js
get /robots.txt 200
body "Sitemap: $site/sitemap-index.xml" /robots.txt
get /sitemap-index.xml 200
body "$site/sitemap-0.xml" /sitemap-index.xml
get /en/ 200
asset=$(grep -oE '/_astro/[^" ]+\.css' "$dir/body" | head -n 1)
get "$asset" 200
header Cache-Control 'public, max-age=31536000, immutable' "$asset"
get /missing-page/ 404
header Cache-Control no-cache /missing-page/
body '<html' /missing-page/

[ "$failed" = 0 ] || exit 1
echo "$image serves $site as expected"
