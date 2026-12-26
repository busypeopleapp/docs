#!/bin/sh
# Installs BusyPeople on one Linux server, with a domain and Docker: the steps
# of https://docs.busypeople.app/en/server/deploy/install/, done for you.
#
#   curl -fsSL https://get.busypeople.app -o install.sh
#   sh install.sh --dry-run    shows what it would do, and changes nothing
#   sh install.sh --confirm    shows each step, and asks before doing it
#   sh install.sh              asks what it needs to know, then installs
#   sh install.sh --help       lists the options
#
# It never replaces a file that exists: run it again to resume an installation
# that stopped.
set -eu

DOCS=https://docs.busypeople.app/en/server/deploy/install/
PROJECT=busypeople

DIR=/opt/busypeople
DOMAIN=
EMAIL=
PUBLIC_IP=
SERVER_VERSION=
WEB_VERSION=
DRY_RUN=false
CONFIRM=false

SUDO=
RESUME=false
NUMBER=0
TMP=

usage() {
	cat <<'EOF_USAGE'
Installs BusyPeople on this server, with a domain and Docker.

Usage: sh install.sh [options]

  --dry-run              Show what would be done, and change nothing
  --confirm              Show each step, and ask before doing it
  --domain <domain>      Your domain, such as example.com
  --email <email>        Your email address, for the certificate authority
  --public-ip <address>  The public IPv4 address of this server, for calls
  --dir <folder>         Where to write the files (default: /opt/busypeople)
  --server-version <v>   The version of the server (default: the latest)
  --web-version <v>      The version of the web app (default: the latest)
  --help                 Show this help

What is missing is asked. The account of the administrator is always asked, by
the server itself.
EOF_USAGE
}

# --- Messages -----------------------------------------------------------------

say() { printf '%s\n' "$*"; }
note() { printf '  %s\n' "$*"; }
warn() { printf '  Warning: %s\n' "$*" >&2; }
die() {
	printf '\nError: %s\n' "$*" >&2
	exit 1
}

# A problem that stops the installation. A dry run goes on, to show the rest.
problem() {
	if "$DRY_RUN"; then
		warn "the installation would stop here: $*"
	else
		die "$*"
	fi
}

# --- Questions ----------------------------------------------------------------

# The script may come from a pipe (curl | sh): answers come from the terminal.
has_terminal() { (: </dev/tty) 2>/dev/null; }

# ask <question> <default>: the answer is in ANSWER.
ask() {
	has_terminal || die "no terminal to ask: $1. Give it as an option, see --help"
	if [ -n "$2" ]; then
		printf '  %s [%s]: ' "$1" "$2" >/dev/tty
	else
		printf '  %s: ' "$1" >/dev/tty
	fi
	IFS= read -r ANSWER </dev/tty || die "no answer"
	[ -n "$ANSWER" ] || ANSWER=$2
}

agree() {
	ask "$1 (y/N)" ""
	case $ANSWER in [yY] | [yY][eE][sS]) return 0 ;; *) return 1 ;; esac
}

# --- Actions ------------------------------------------------------------------

# Shows a command, and runs it unless this is a dry run.
run() {
	printf '  $ %s\n' "$*"
	"$DRY_RUN" || "$@"
}

as_root() {
	if [ -n "$SUDO" ]; then run "$SUDO" "$@"; else run "$@"; fi
}

# The same, silent, for reading: never in a dry run, which asks no password.
read_as_root() {
	if [ -n "$SUDO" ] && ! "$DRY_RUN"; then "$SUDO" "$@"; else "$@"; fi
}

compose() { as_root docker compose --project-directory "$DIR" "$@"; }

# write_file <path> <mode>: writes what it reads, unless the file exists.
write_file() {
	if read_as_root test -e "$1"; then
		note "$1 exists: kept as it is"
		cat >/dev/null
		return
	fi
	if "$DRY_RUN"; then
		note "Write $1 (mode $2):"
		sed 's/^/    | /'
		return
	fi
	note "Write $1 (mode $2)"
	${SUDO:+"$SUDO"} install -m "$2" /dev/null "$1"
	${SUDO:+"$SUDO"} tee "$1" >/dev/null
}

install_package() {
	if has apt-get; then
		as_root apt-get update -q
		as_root apt-get install -y -q "$@"
	elif has dnf; then
		as_root dnf install -y "$@"
	elif has yum; then
		as_root yum install -y "$@"
	elif has zypper; then
		as_root zypper --non-interactive install "$@"
	elif has apk; then
		as_root apk add "$@"
	else
		problem "install $* yourself: this script doesn't know the package manager of this server"
	fi
}

has() { command -v "$1" >/dev/null 2>&1; }

# step <title> <function> [<test>]: skipped when the test says it isn't needed.
# With --confirm, shows it as a dry run, then asks.
step() {
	NUMBER=$((NUMBER + 1))
	printf '\n%s. %s\n' "$NUMBER" "$1"
	if [ $# -gt 2 ] && ! "$3"; then
		note "Nothing to do: already there"
		return
	fi
	if "$CONFIRM" && ! "$DRY_RUN"; then
		(
			DRY_RUN=true
			"$2"
		)
		agree "Do this step?" || {
			say "Stopped before step $NUMBER. Run the script again to resume."
			exit 1
		}
	fi
	"$2"
}

# --- What it reads ------------------------------------------------------------

valid_domain() {
	printf '%s' "$1" | grep -Eq '^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$'
}
valid_email() { printf '%s' "$1" | grep -Eq '^[^[:space:]@$"'"'"']+@[^[:space:]@$"'"'"']+\.[^[:space:]@$"'"'"']+$'; }
valid_ip() {
	printf '%s' "$1" | awk -F. 'NF != 4 { exit 1 } { for (i = 1; i <= 4; i++) if ($i !~ /^[0-9][0-9]?[0-9]?$/ || $i > 255) exit 1 }'
}
valid_version() { printf '%s' "$1" | grep -Eq '^v[0-9]+\.[0-9]+\.[0-9]+([.-][A-Za-z0-9.-]+)?$'; }

private_ip() {
	case $1 in
	10.* | 127.* | 192.168.* | 169.254.* | 172.1[6-9].* | 172.2[0-9].* | 172.3[01].*) return 0 ;;
	100.6[4-9].* | 100.[7-9][0-9].* | 100.1[01][0-9].* | 100.12[0-7].*) return 0 ;;
	*) return 1 ;;
	esac
}

# The address this server uses to go out, when it is a public one.
guess_ip() {
	has ip || return 0
	guess=$(ip -4 route get 1.1.1.1 2>/dev/null | sed -n 's/.* src \([0-9.]*\).*/\1/p' | head -n 1)
	if [ -n "$guess" ] && ! private_ip "$guess"; then printf '%s' "$guess"; fi
}

# The tag GitHub's "latest release" page of a repository sends to.
latest_version() {
	curl -fsSLI -o /dev/null -w '%{url_effective}' "https://github.com/busypeopleapp/$1/releases/latest" | sed 's|.*/||'
}

env_value() { read_as_root sed -n "s/^$1=//p" "$DIR/.env"; }

# --- The steps ----------------------------------------------------------------

check_server() {
	[ "$(uname -s)" = Linux ] || problem "this script only works on Linux. BusyPeople also runs on other systems: see ${DOCS}#go-further"
	# TODO(arm64): accept aarch64 once a release publishes linux/arm64 images.
	case $(uname -m) in
	x86_64 | amd64) ;;
	*) problem "the images are for amd64 processors, and this one is $(uname -m)" ;;
	esac

	if [ "$(id -u)" != 0 ]; then
		SUDO=sudo
		has sudo || problem "run this script as root, or install sudo"
	fi

	if has docker; then
		if ! docker compose version >/dev/null 2>&1; then
			problem "Docker is installed without its Compose plugin: see https://docs.docker.com/compose/install/linux/"
		fi
		if ! "$DRY_RUN" && ! read_as_root docker info >/dev/null 2>&1; then
			die "Docker is installed, but doesn't answer. Start it, then run this script again"
		fi
		server=$(read_as_root docker ps -aq \
			--filter "label=com.docker.compose.project=$PROJECT" \
			--filter label=com.docker.compose.service=server \
			--filter label=com.docker.compose.oneoff=False 2>/dev/null || true)
		[ -z "$server" ] || problem "BusyPeople is already installed on this server. To upgrade it, see ${DOCS}#upgrade"
	fi

	if read_as_root test -e "$DIR/.env"; then
		RESUME=true
		note "Found $DIR/.env: resuming with its values"
	elif has docker && read_as_root docker volume inspect "${PROJECT}_postgres" >/dev/null 2>&1; then
		problem "there is a database of BusyPeople on this server, but no $DIR/.env with its password. Put that file back, or give its folder with --dir"
	fi

	if has ss && [ -n "$(ss -Hltn '( sport = :80 or sport = :443 )' 2>/dev/null)" ]; then
		problem "another program uses port 80 or 443. Behind an existing nginx, see ${DOCS}#behind-an-existing-nginx"
	fi
	note "Done"
}

ask_values() {
	if "$RESUME"; then
		if ! "$DRY_RUN" || [ -r "$DIR/.env" ]; then
			DOMAIN=$(env_value DOMAIN)
			PUBLIC_IP=$(env_value PUBLIC_IP)
		fi
	fi
	if "$DRY_RUN"; then
		DOMAIN=${DOMAIN:-example.com}
		EMAIL=${EMAIL:-you@example.com}
		PUBLIC_IP=${PUBLIC_IP:-$(guess_ip)}
		PUBLIC_IP=${PUBLIC_IP:-203.0.113.10}
	elif ! "$RESUME"; then
		[ -n "$DOMAIN" ] || {
			ask "Your domain, such as example.com" ""
			DOMAIN=$ANSWER
		}
		[ -n "$EMAIL" ] || {
			ask "Your email address, for the certificate authority" ""
			EMAIL=$ANSWER
		}
		[ -n "$PUBLIC_IP" ] || {
			ask "The public IPv4 address of this server" "$(guess_ip)"
			PUBLIC_IP=$ANSWER
		}
	fi
	DOMAIN=$(printf '%s' "$DOMAIN" | tr '[:upper:]' '[:lower:]' | sed 's|^https*://||; s|/*$||; s|\.$||')
	valid_domain "$DOMAIN" || die "\"$DOMAIN\" isn't a domain. Write it without https:// nor a port, such as example.com"
	"$RESUME" || valid_email "$EMAIL" || die "\"$EMAIL\" isn't an email address"
	valid_ip "$PUBLIC_IP" || die "\"$PUBLIC_IP\" isn't an IPv4 address"
	if private_ip "$PUBLIC_IP"; then warn "$PUBLIC_IP is a private address: calls will only work inside its network"; fi
	note "Domain: $DOMAIN"
	note "Public address: $PUBLIC_IP"
	note "Folder: $DIR"
}

# "check-dns" is any name: it is only there with the record *.<domain>.
check_dns() {
	has getent || {
		note "Not checked: getent is missing"
		return
	}
	wrong=
	for name in "$DOMAIN" "api.$DOMAIN" "check-dns.$DOMAIN"; do
		found=$(getent ahostsv4 "$name" 2>/dev/null | awk 'NR == 1 { print $1 }')
		if [ "$found" = "$PUBLIC_IP" ]; then
			note "$name: $found"
		else
			warn "$name gives ${found:-no address}, not $PUBLIC_IP"
			wrong=true
		fi
	done
	[ -n "$wrong" ] || return 0
	note "At your DNS provider, create two A records to $PUBLIC_IP: $DOMAIN and *.$DOMAIN"
	note "Without them, BusyPeople can't get its certificates."
	"$DRY_RUN" || agree "Continue anyway?" || die "stopped, nothing was changed. Run the script again once the records are there"
}

lacks_tools() { ! has curl || ! has openssl; }
lacks_docker() { ! has docker; }

install_tools() {
	missing=
	for tool in curl openssl; do has "$tool" || missing="$missing $tool"; done
	# shellcheck disable=SC2086 # a list of names
	install_package ca-certificates $missing
}

install_docker() {
	note "With the script Docker publishes for that, https://get.docker.com"
	"$DRY_RUN" || TMP=$(mktemp)
	run curl -fsSL https://get.docker.com -o "${TMP:-get-docker.sh}"
	as_root sh "${TMP:-get-docker.sh}"
	if [ -d /run/systemd/system ]; then as_root systemctl enable --now docker; fi
	"$DRY_RUN" || read_as_root docker compose version >/dev/null || die "Docker's Compose plugin is missing"
}

write_files() {
	if "$DRY_RUN"; then
		settings_key='<made with: openssl rand -base64 32>'
		postgres_password='<made with: openssl rand -hex 24>'
		rabbitmq_password=$postgres_password
	fi
	if ! "$RESUME"; then
		if ! "$DRY_RUN" || has curl; then
			SERVER_VERSION=${SERVER_VERSION:-$(latest_version server)} || true
			WEB_VERSION=${WEB_VERSION:-$(latest_version web)} || true
		fi
		if "$DRY_RUN"; then
			SERVER_VERSION=${SERVER_VERSION:-<the latest>}
			WEB_VERSION=${WEB_VERSION:-<the latest>}
		else
			for version in "$SERVER_VERSION" "$WEB_VERSION"; do
				valid_version "$version" || die "\"$version\" isn't a version. Give them with --server-version and --web-version, such as v1.2.3"
			done
			settings_key=$(openssl rand -base64 32)
			postgres_password=$(openssl rand -hex 24)
			rabbitmq_password=$(openssl rand -hex 24)
		fi
	fi

	as_root mkdir -p "$DIR"
	# The same files as on the page: scripts/install.test.ts compares them.
	write_file "$DIR/compose.yaml" 644 <<'EOF_COMPOSE'
# BusyPeople on one host, with only a domain and Docker.
name: busypeople
x-server: &server
    image: ghcr.io/busypeopleapp/server:${SERVER_VERSION}
    environment:
        REST_PUBLIC_URL: https://api.${DOMAIN}
        CORS_ORIGINS: https://${DOMAIN},https://*.${DOMAIN}
        REST_TRUSTED_PROXIES: 172.30.0.0/24
        REST_RATELIMIT_ENABLED: 'true'
        LOG_PRODUCTION: 'true'
        SETTINGS_KEY: ${SETTINGS_KEY}
        DB_READ_DSN: host=postgres user=busypeople password=${POSTGRES_PASSWORD} dbname=busypeople sslmode=disable TimeZone=UTC
        DB_WRITE_DSN: host=postgres user=busypeople password=${POSTGRES_PASSWORD} dbname=busypeople sslmode=disable TimeZone=UTC
        RABBIT_SERVERS: amqp://busypeople:${RABBITMQ_PASSWORD}@rabbitmq:5672
        REDIS_ENABLED: 'true'
        REDIS_ADDRESS: valkey:6379
        SFU_EMBEDDED: 'true'
        SFU_UDP_PORT_MIN: 50000
        SFU_UDP_PORT_MAX: 50099
        SFU_PUBLIC_IPS: ${PUBLIC_IP}
services:
    migrate:
        <<: *server
        entrypoint: ['/app/goose', '-dir', '/app/migrations', 'up']
        environment:
            GOOSE_DRIVER: postgres
            GOOSE_DBSTRING: postgres://busypeople:${POSTGRES_PASSWORD}@postgres:5432/busypeople?sslmode=disable
        depends_on:
            postgres: { condition: service_healthy }
    server:
        <<: *server
        restart: unless-stopped
        depends_on:
            migrate: { condition: service_completed_successfully }
            files-owner: { condition: service_completed_successfully }
            rabbitmq: { condition: service_healthy }
            valkey: { condition: service_started }
        ports: ['50000-50099:50000-50099/udp']
        volumes: ['files:/files']
    # The server runs as user 10001: give it the volume of the files.
    files-owner:
        image: valkey/valkey:9-alpine
        user: root
        entrypoint: ['chown', '10001:10001', '/files']
        volumes: ['files:/files']
    valkey:
        image: valkey/valkey:9-alpine
        restart: unless-stopped
        volumes: ['valkey:/data']
    web:
        image: ghcr.io/busypeopleapp/web:${WEB_VERSION}
        restart: unless-stopped
        environment:
            BUSYPEOPLE_API_URL: https://api.${DOMAIN}
            BUSYPEOPLE_APP_DOMAIN: ${DOMAIN}
    caddy:
        image: caddy:2
        restart: unless-stopped
        ports: ['80:80', '443:443', '443:443/udp']
        environment:
            DOMAIN: ${DOMAIN}
            ACME_EMAIL: ${ACME_EMAIL}
        volumes:
            - ./Caddyfile:/etc/caddy/Caddyfile:ro
            - caddy:/data
    postgres:
        image: postgres:18-alpine
        restart: unless-stopped
        environment:
            POSTGRES_USER: busypeople
            POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
        volumes: ['postgres:/var/lib/postgresql']
        healthcheck:
            {
                test:
                    [
                        'CMD',
                        'pg_isready',
                        '-U',
                        'busypeople',
                        '-h',
                        '127.0.0.1',
                    ],
                interval: 2s,
                retries: 30,
            }
    rabbitmq:
        image: rabbitmq:4-alpine
        restart: unless-stopped
        environment:
            RABBITMQ_DEFAULT_USER: busypeople
            RABBITMQ_DEFAULT_PASS: ${RABBITMQ_PASSWORD}
        volumes: ['rabbitmq:/var/lib/rabbitmq']
        healthcheck:
            {
                test:
                    [
                        'CMD',
                        'rabbitmq-diagnostics',
                        '-q',
                        'check_port_connectivity',
                    ],
                interval: 5s,
                retries: 20,
            }
networks:
    default:
        ipam: { config: [{ subnet: 172.30.0.0/24 }] }
volumes: { files: {}, valkey: {}, caddy: {}, postgres: {}, rabbitmq: {} }
EOF_COMPOSE
	write_file "$DIR/Caddyfile" 644 <<'EOF_CADDYFILE'
{
	email {$ACME_EMAIL}
	on_demand_tls {
		ask http://127.0.0.1:9180/
	}
}

# Allows a certificate for admin, api, and a workspace that exists, nothing else.
http://127.0.0.1:9180 {
	@fixed vars {query.domain} admin.{$DOMAIN} api.{$DOMAIN}
	handle @fixed {
		respond 200
	}
	@workspace vars_regexp slug {query.domain} ^([a-z0-9-]+)\.{$DOMAIN}$
	handle @workspace {
		rewrite * /workspaces/by_slug/{re.slug.1}
		reverse_proxy server:8000
	}
	handle {
		respond 403
	}
}

api.{$DOMAIN} {
	tls force_automate
	reverse_proxy server:8000
}

{$DOMAIN}, admin.{$DOMAIN} {
	tls force_automate
	reverse_proxy web:8080
}

*.{$DOMAIN} {
	tls {
		on_demand
	}
	reverse_proxy web:8080
}
EOF_CADDYFILE
	if "$RESUME"; then
		note "$DIR/.env exists: kept as it is"
	else
		write_file "$DIR/.env" 600 <<EOF_ENV
DOMAIN=$DOMAIN
ACME_EMAIL=$EMAIL
# The host's public IPv4, for calls.
PUBLIC_IP=$PUBLIC_IP
SERVER_VERSION=$SERVER_VERSION
WEB_VERSION=$WEB_VERSION
# Never change it, and back it up.
SETTINGS_KEY=$settings_key
POSTGRES_PASSWORD=$postgres_password
RABBITMQ_PASSWORD=$rabbitmq_password
EOF_ENV
	fi
}

download_images() { compose pull; }

# The server must start within a minute after init, and not before, or the
# workspace has no #General channel: one step does both.
create_and_start() {
	note "The server asks for your account and your first workspace, unless they exist. Answer:"
	note "  Insecure mode: N"
	note "  Application domain: $DOMAIN"
	if "$DRY_RUN"; then
		compose run --rm server init
	else
		has_terminal || die "no terminal to answer the questions of the server"
		compose run --rm server init </dev/tty ||
			die "the server didn't finish its preparation. Run this script again to resume"
	fi
	compose up -d
}

check_result() {
	url="https://api.$DOMAIN/monitoring/readiness"
	if "$DRY_RUN"; then
		note "Wait for $url to answer"
		return
	fi
	note "Waiting for $url (up to 2 minutes)"
	tries=0
	until curl -fsS -m 10 -o /dev/null "$url" 2>/dev/null; do
		tries=$((tries + 1))
		if [ "$tries" -ge 24 ]; then
			warn "it doesn't answer yet. Check the DNS records, and the ports 80 and 443 in the firewall of your host. Then see: ${SUDO:+$SUDO }docker compose --project-directory $DIR logs caddy server"
			return
		fi
		sleep 5
	done
	note "It answers"
}

finish() {
	if "$DRY_RUN"; then
		printf '\nThis was a dry run: nothing was changed.\n'
		return
	fi
	cat <<EOF_FINISH

BusyPeople is installed in $DIR. What is left to do:

  1. Open the ports 80 (TCP), 443 (TCP and UDP) and 50000 to 50099 (UDP) in the
     firewall of your host, if it has one.
  2. Open https://admin.$DOMAIN, and add a place for the files:
     Instance, Storages, Create, Local filesystem, with /files as root path.
     See ${DOCS}#5-add-a-place-for-the-files
  3. Keep a copy of $DIR/.env away from this server. Without it, a backup
     can't be restored. See ${DOCS}#back-up
EOF_FINISH
}

main() {
	while [ $# -gt 0 ]; do
		case $1 in
		--dry-run) DRY_RUN=true ;;
		--confirm) CONFIRM=true ;;
		--help | -h)
			usage
			exit 0
			;;
		--domain | --email | --public-ip | --dir | --server-version | --web-version)
			[ $# -ge 2 ] && [ -n "$2" ] || die "$1 needs a value"
			case $1 in
			--domain) DOMAIN=$2 ;;
			--email) EMAIL=$2 ;;
			--public-ip) PUBLIC_IP=$2 ;;
			--dir) DIR=$2 ;;
			--server-version) SERVER_VERSION=$2 ;;
			--web-version) WEB_VERSION=$2 ;;
			esac
			shift
			;;
		*) die "unknown option $1, see --help" ;;
		esac
		shift
	done
	case $DIR in /*) ;; *) die "--dir needs a full path, such as /opt/busypeople" ;; esac
	trap '[ -z "$TMP" ] || rm -f "$TMP"' EXIT

	if "$DRY_RUN"; then say "Dry run: nothing will be changed."; fi

	# These three only read and ask.
	say ""
	say "Checking this server"
	check_server
	say ""
	say "Your installation"
	ask_values
	say ""
	say "Checking the DNS records"
	check_dns

	step "Install curl and openssl" install_tools lacks_tools
	step "Install Docker" install_docker lacks_docker
	step "Write the files" write_files
	step "Download the programs" download_images
	step "Create your account, and start BusyPeople" create_and_start
	say ""
	say "Checking that it runs"
	check_result
	finish
}

# At the end, so that a download cut halfway runs nothing.
main "$@"
