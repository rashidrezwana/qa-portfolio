#!/usr/bin/env bash
# Starts the local shop API, runs the JMeter plan in non-GUI mode and builds the HTML dashboard.
# Usage: ./run-load-test.sh 20 60   (users, duration in seconds)
set -euo pipefail
USERS="${1:-10}"
DURATION="${2:-60}"
RAMPUP="${RAMPUP:-10}"
PORT="${PORT:-3080}"
HERE="$(cd "$(dirname "$0")" && pwd)"
NAME="${USERS}-users"
mkdir -p "$HERE/results" "$HERE/report"
rm -rf "$HERE/results/$NAME.jtl" "$HERE/report/$NAME"

PORT="$PORT" node "$HERE/app/server.js" &
SERVER=$!
trap 'kill $SERVER' EXIT
for _ in $(seq 1 20); do curl -sf "http://localhost:$PORT/health" >/dev/null && break || sleep 0.5; done

jmeter -n -t "$HERE/jmeter/shop-load-test.jmx" \
  -Jusers="$USERS" -Jrampup="$RAMPUP" -Jduration="$DURATION" -Jport="$PORT" \
  -l "$HERE/results/$NAME.jtl" -e -o "$HERE/report/$NAME" -j "$HERE/results/$NAME-jmeter.log"
echo "Dashboard: $HERE/report/$NAME/index.html"
