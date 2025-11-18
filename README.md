# Axios Proxy Gremlin Demo

This repo demonstrates that:

- Both containers have `HTTP_PROXY` / `HTTPS_PROXY` set in the environment.
- Both containers use Axios to call `https://httpbin.org/get`.
- **Only** the container that wires those env vars into Axios via `http(s)-proxy-agent` produces Gremlin Failure Flags (sidecar tunnels).

## Services

- `sidecar` – Gremlin Failure Flags sidecar using your existing SSM config ARN.
- `app-without-proxy` – Axios with **no** code-level proxy wiring.
- `app-with-proxy` – Axios with explicit proxy wiring using `http-proxy-agent` / `https-proxy-agent`.

## How to run

```bash
cd axios-proxy-gremlin-demo

# Start everything
docker compose up -d --build

# Run tests and capture logs
chmod +x scripts/run-tests.sh
scripts/run-tests.sh

# Inspect sidecar behavior
cat Container_Logs.txt
```

`Container_Logs.txt` should show tunnels / observations for `httpbin.org` only from `app-with-proxy`.
