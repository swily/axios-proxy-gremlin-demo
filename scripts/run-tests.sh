#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

# Hit both apps
echo "=== app-without-proxy (/test) ===" 
curl -s http://localhost:8081/test || echo "request failed"

echo
echo "=== app-with-proxy (/test) ==="
curl -s http://localhost:8082/test || echo "request failed"

echo
echo "=== Sidecar logs (raw tail, last 300 lines) ===" > Container_Logs.txt

docker logs $(docker compose ps -q sidecar) 2>&1 | tail -n 300 >> Container_Logs.txt || true

echo "Wrote Container_Logs.txt"
