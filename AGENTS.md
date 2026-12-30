# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

- **The package and the app share these contracts: `/data/password`, the app's `password` command reading a piped password, `ELECTRUM_SERVER`, `LND_REST_SERVER` with `LND_MACAROON_FILE` and `LND_TLS_CERT_FILE`, the `SMTP_*` variables, `MEMPOOL_URLS` and `BITCOIN_UI_URLS`, `LOG_LEVEL`, and `TOR_SOCKS_SERVER` with the `/data/tor.json` the app writes.** Change one only together with `stupleb/coincounter`.
