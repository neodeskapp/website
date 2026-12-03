#!/usr/bin/env bash
# The console the docs screenshots are taken from: a NeoDesk server built
# from a checkout of neodeskapp/neodesk, in a Docker container with fresh
# demo data. The console answers on http://127.0.0.1:25080, and Caddy
# (shots/Caddyfile) serves it as https://desk.fernhill-it.de on
# 127.0.0.1:25443, which shots.ts maps that name to (the "resolve" in
# shots.json), so the pages show the sample company's address.
#
#   shots/console.sh up <server checkout>   build the server and start the console
#   shots/console.sh down                   remove it
#
# "up" builds the web console (npm run build in web-ui, which needs its
# node_modules) and the server and devseed with Go into $ND_SHOTS_BIN
# (default ~/.cache/neodesk-shots), then starts the container ndshots. The
# admin password ends up in $ND_SHOTS_BIN/admin_password and the device
# tokens in $ND_SHOTS_BIN/devices/, for shots/data.ts and shots.ts.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
bin="${ND_SHOTS_BIN:-$HOME/.cache/neodesk-shots}"
name=ndshots
case "${1:-}" in
	up)
		src="$(cd "${2:?name the server checkout}" && pwd)"
		mkdir -p "$bin"
		(cd "$src/web-ui" && npm run build)
		(cd "$src/neodesk-server" && go run ./cmd/embed-webui -from ../web-ui/build \
			&& CGO_ENABLED=0 go build -o "$bin/neodesk-server" . \
			&& CGO_ENABLED=0 go build -o "$bin/devseed" ./cmd/devseed)
		docker rm -f "$name" "$name-https" >/dev/null 2>&1 || true
		docker run -d --name "$name" --hostname desk -p 127.0.0.1:25080:5000 -p 127.0.0.1:25443:443 \
			-v "$here:/nd:ro" -v "$bin:/ndbin:ro" -v /etc/ssl/certs:/etc/ssl/certs:ro node:22-bookworm-slim bash /nd/instance.sh >/dev/null
		for _ in $(seq 1 120); do
			if docker exec "$name" test -f /stack/ready 2>/dev/null; then break; fi
			if [ "$(docker inspect -f '{{.State.Running}}' "$name")" != true ]; then docker logs --tail 40 "$name"; exit 1; fi
			sleep 3
		done
		docker exec "$name" test -f /stack/ready || { docker logs --tail 40 "$name"; exit 1; }
		docker run -d --name "$name-https" --network "container:$name" \
			-v "$here/Caddyfile:/etc/caddy/Caddyfile:ro" caddy:2.10.2 >/dev/null
		umask 077
		docker exec "$name" cat /stack/secrets/admin_password > "$bin/admin_password"
		rm -rf "$bin/devices" && docker cp "$name:/stack/secrets/devices" "$bin/devices" >/dev/null
		echo "The console is up on http://127.0.0.1:25080 and as https://desk.fernhill-it.de on 127.0.0.1:25443"
		;;
	down)
		docker rm -f "$name-https" "$name" >/dev/null
		;;
	*)
		sed -n '2,13p' "$0"
		exit 2
		;;
esac
