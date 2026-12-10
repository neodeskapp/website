#!/usr/bin/env bash
# Runs inside the shots console's container (node:22-bookworm-slim, started
# by shots/console.sh with this folder and the built server at /nd): one
# NeoDesk server with its console on fresh data, filled by devseed demo and
# renamed to the sample company Fernhill IT. Secrets go to /stack/secrets:
# the admin password, and a device token for each computer in TOKEN_DEVICES
# that shots/data.ts opens tickets with.
set -euo pipefail
export RUSTDESK_PATH=/opt/rustdesk DATA_DIR=/app/data
export DB_PATH=/opt/rustdesk/db_v2.sqlite3 PUB_KEY_PATH=/opt/rustdesk/id_ed25519.pub API_KEY_PATH=/opt/rustdesk/.api_key
export NODE_ENV=production DOCKER=true SERVER_BACKEND=neodesk API_ENABLED=false
export HBBS_API_URL=http://127.0.0.1:21121/api NEODESK_API_URL=http://127.0.0.1:21121/api
export ENCRYPTED_ONLY=1 SIGNAL_PORT=21116 SIGNAL_RATE_LIMIT_PER_IP=0 HOST=0.0.0.0 API_HOST=0.0.0.0
export NTP_SERVERS=pool.ntp.org BILLING_MAX_CLOCK_SKEW_MS=2000 BILLING_REQUIRE_SYNCED_CLOCK=0 BILLING_TRUST_OS_NTP=Y
export API_ENABLED=true API_PORT=21125 GO_API_PORT=21121
export AGENT_BUILD_WORKER=off
export RATE_LIMIT_MAX=1000000 PANEL_READ_RATE_LIMIT_MAX=1000000 WIDGET_RATE_LIMIT_MAX=1000000
export LOGIN_RATE_LIMIT_MAX=1000000 UPLOAD_RATE_LIMIT_MAX=1000000 FILE_ACCESS_RATE_LIMIT_MAX=1000000
export PANEL_PREFERENCE_RATE_LIMIT_MAX=1000000 RDCLIENT_PAGE_RATE_LIMIT_MAX=1000000 ND_REGISTER_RATE_LIMIT_MAX=1000000
export TZ=Europe/Berlin
# Caddy (shots/Caddyfile) is the HTTPS proxy in front of the console
export TRUST_PROXY=loopback
S=/stack/secrets; L=/stack/logs
mkdir -p /opt/rustdesk /app/data /console "$S" "$L"
rand() { head -c 24 /dev/urandom | base64 | tr -d '/+=' | head -c 28; }
[ -f "$S/admin_password" ] || printf 'Adm1n-%s!x' "$(rand)" > "$S/admin_password"
[ -f "$S/session_secret" ] || printf '%s%s' "$(rand)" "$(rand)" > "$S/session_secret"
[ -f /opt/rustdesk/.api_key ] || { head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n' > /opt/rustdesk/.api_key; chmod 600 /opt/rustdesk/.api_key; }
ADMIN_PW="$(cat "$S/admin_password")"
export SESSION_SECRET="$(cat "$S/session_secret")"
export DEFAULT_ADMIN_USERNAME=admin DEFAULT_ADMIN_PASSWORD="$ADMIN_PW" INIT_ADMIN_USER=admin INIT_ADMIN_PASS="$ADMIN_PW" ADMIN_PASSWORD="$ADMIN_PW"
export DB_TYPE=sqlite DB_URL="$DB_PATH" CONSOLE_DIR=/console CONSOLE_PORT=5000
export NODE_NO_WARNINGS=1

PID=
start() {
	(cd /opt/rustdesk && exec /ndbin/neodesk-server -mode all -api-port 21121 -key-file /opt/rustdesk/id_ed25519) >>"$L/go.log" 2>&1 &
	PID=$!
	for _ in $(seq 1 120); do
		if node -e 'fetch("http://127.0.0.1:5000/health").then(r=>process.exit(r.ok?0:1),()=>process.exit(1))'; then return 0; fi
		sleep 1
	done
	echo "server did not come up"; tail -n 40 "$L/go.log"; exit 1
}
stop() { kill "$PID"; wait "$PID" 2>/dev/null || true; }
sql() { node -e 'const {DatabaseSync}=require("node:sqlite");const d=new DatabaseSync(process.argv[1]);d.exec(process.argv[2]);d.close()' "$DB_PATH" "$1"; }

if [ ! -f /stack/seeded ]; then
	start; stop
	sql "INSERT INTO server_config (key, value) VALUES ('devseed_test_stack', '1') ON CONFLICT (key) DO UPDATE SET value = excluded.value"
	start
	/ndbin/devseed demo --panel http://127.0.0.1:5000 >"$L/seed.log" 2>&1 || { echo "seed failed"; tail -n 30 "$L/seed.log"; exit 1; }
	sql "UPDATE saved_reports SET created_at = (SELECT MIN(created_at) FROM saved_reports)" || true
	stop
	node /nd/rename.cjs /nd/pairs.txt "$DB_PATH" | tee "$L/rename.log"
	# Device tokens as the server stores them: only the SHA-256 of each
	mkdir -p "$S/devices"
	for id in 900100001 900100002 900100017; do
		tok="$(rand)$(rand)"
		printf '%s' "$tok" > "$S/devices/$id"
		hash=$(printf '%s' "$tok" | sha256sum | cut -d' ' -f1)
		sql "INSERT INTO access_tokens (token, token_hash, user_id, client_id, client_uuid, expires_at, ip_address, token_kind) VALUES ('sha256 $hash', '$hash', 1, '$id', '', '2999-12-31 23:59:59.000', '', 'device')"
	done
	touch /stack/seeded
fi
start
if [ -f /app/data/dev-online-ids.json ]; then
	/ndbin/devseed heartbeats >"$L/heartbeats.log" 2>&1 &
	sleep 20
fi
# The IoT devices on the CDAP gateway (cdap.cjs)
node /nd/cdap.cjs "$S/admin_password" >"$L/cdap.log" 2>&1 &
touch /stack/ready
echo "[ndshots] ready"
wait "$PID"
