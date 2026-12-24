# The documentation site, served by Caddy. Built from the static site
# `pnpm build` writes to dist/, with the repository as context:
#
#   pnpm sync && pnpm build && docker build -f docker/Dockerfile -t busypeople-docs .
#
# The site's address (SITE_URL) is baked in at build time: set it when running
# `pnpm build`, not on the container. Listens on :8080, plain HTTP, as a
# non-root user; TLS and HSTS are the front proxy's job.

ARG CADDY_VERSION=2.10

# The official binary has a file capability (to bind ports below 1024),
# which a container run with no-new-privileges refuses to execute: drop it,
# as the site listens on 8080.
FROM caddy:${CADDY_VERSION}-alpine AS caddy
RUN apk add --no-cache libcap-utils && setcap -r /usr/bin/caddy

FROM alpine:3.22

ARG VERSION=dev
ARG REVISION=unknown
LABEL org.opencontainers.image.title="BusyPeople Docs" \
      org.opencontainers.image.description="The documentation and help site of BusyPeople, served by Caddy" \
      org.opencontainers.image.source="https://github.com/busypeopleapp/docs" \
      org.opencontainers.image.licenses="MIT" \
      org.opencontainers.image.version="${VERSION}" \
      org.opencontainers.image.revision="${REVISION}"

RUN apk add --no-cache ca-certificates mailcap \
    && adduser -D -H -u 10001 -s /sbin/nologin busypeople

COPY --from=caddy /usr/bin/caddy /usr/bin/caddy
COPY docker/Caddyfile /etc/caddy/Caddyfile
# Owned by root: the server can read the site, not change it.
COPY --chmod=a+rX dist/ /srv/

USER busypeople
# Caddy's own files: under /tmp, a tmpfs when the container runs read-only.
ENV XDG_CONFIG_HOME=/tmp/caddy/config \
    XDG_DATA_HOME=/tmp/caddy/data
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
