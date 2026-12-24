#!/usr/bin/env bash
# Tells whether an image of ghcr.io exists, a private one included:
# exits 0 when it does, 1 when it doesn't, 2 when ghcr.io can't tell.
#
# usage: image-exists.sh <owner/name>:<tag>
# needs: GH_TOKEN, allowed to read the image (packages: read)
set -euo pipefail

name=${1%:*}
tag=${1##*:}

# The tokens go through a configuration, never the command line.
token=$(printf 'user = "x:%s"\n' "$GH_TOKEN" |
	curl -fsS --retry 3 -K - "https://ghcr.io/token?service=ghcr.io&scope=repository:${name}:pull" | jq -r .token) || {
	echo "ghcr.io refuses to read ${name}" >&2
	exit 2
}
code=$(printf 'header = "Authorization: Bearer %s"\n' "$token" |
	curl -sS --retry 3 -o /dev/null -w '%{http_code}' -K - \
		-H 'Accept: application/vnd.oci.image.index.v1+json' \
		-H 'Accept: application/vnd.oci.image.manifest.v1+json' \
		-H 'Accept: application/vnd.docker.distribution.manifest.list.v2+json' \
		-H 'Accept: application/vnd.docker.distribution.manifest.v2+json' \
		"https://ghcr.io/v2/${name}/manifests/${tag}") || exit 2
case $code in
200) exit 0 ;;
404) exit 1 ;;
*)
	echo "ghcr.io answers ${code} for ${name}:${tag}" >&2
	exit 2
	;;
esac
