<p align="center">
  <img src="icon.svg" alt="CoinCounter Logo" width="21%">
</p>

# CoinCounter on StartOS

> Everything not listed in this document should behave the same as upstream
> CoinCounter. If a feature, setting, or behavior is not mentioned here,
> the upstream documentation is accurate and fully applicable — see the
> Documentation section of `instructions.md` for links.

CoinCounter records how much bitcoin sits in each of your wallets, adds it up and values it in fiat, with watch-only wallets synced from an Electrum server and a wallet that follows an LND node. Upstream: [stupleb/coincounter](https://github.com/stupleb/coincounter).

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

The package runs upstream's own image, `ghcr.io/stupleb/coincounter`, unmodified: one Node process serving the web app and its API on port 4311, as the image's `node` user.

| Subcontainer  | Runs                                                                                    |
| ------------- | --------------------------------------------------------------------------------------- |
| `coincounter` | the `chown` oneshot (as root), then the `primary` daemon through the image's entrypoint |

The image sets `HOST=::`, `DATA_DIR=/data` and `NODE_ENV=production`. The package adds `PORT=4311`, `ELECTRUM_SERVER` when Fulcrum or Electrs is chosen, `LND_REST_SERVER`, `LND_MACAROON_FILE` and `LND_TLS_CERT_FILE` when LND is chosen (see [Dependencies](#dependencies)), and `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURITY`, `SMTP_USER`, `SMTP_PASSWORD` and `SMTP_FROM` for the mail server chosen in Configure SMTP: the server's own SMTP settings (**System > SMTP**, with an optional custom From address), or a server entered in the action. A change to the server's SMTP settings restarts the service while they're chosen. With a mail server set here, the app's **Settings → Notifications** show it read-only; with Disabled, a mail server is entered there.

## Volume and Data Layout

All of CoinCounter's data is on the `main` volume; the `startos` volume holds the package's own state.

| Volume                                   | Mount point                                              | Holds                                                                                        |
| ---------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `main`                                   | `/data`                                                  | `coincounter.db` (SQLite, with its `-wal` and `-shm` files) and `password`, the sign-in hash |
| `startos`                                | (package runtime only)                                   | `store.json`                                                                                 |
| LND's `public`, its `readonly` directory | `/mnt/lnd`, read-only, while LND is chosen and installed | `readonly.macaroon` and LND's `tls.cert`                                                     |

The `chown` oneshot gives `/data` to `node` on every start, so files restored or written as root stay readable.

## File Models

Two files are read by the package; neither is a config file of the app's that the package writes.

- **`store.json`** (`startos` volume): `electrum`, one of `own`, `fulcrum` or `electrs`, written by Select Electrum Server; and `lightning`, `own` or `lnd`, written by Select Lightning Node, absent meaning `own`; and `smtp`, the SDK's SMTP selection (`disabled`, `system` or `custom`), written by Configure SMTP, absent meaning `disabled`. A hand edit survives and restarts the service with the new choice.
- **`password`** (`main` volume): CoinCounter's own file, the scrypt hash its `password` command writes. The package only reads it, to decide whether to raise the Set Password task. Never write it by hand: Set Password applies a password through the app.

## Dependencies

CoinCounter has three optional dependencies: the Electrum server chosen in Select Electrum Server, at most one of Fulcrum and Electrs, and LND, chosen in Select Lightning Node.

| Dependency | Becomes required when   | Health checks it waits on  |
| ---------- | ----------------------- | -------------------------- |
| Fulcrum    | `electrum` is `fulcrum` | `primary`, `sync-progress` |
| Electrs    | `electrum` is `electrs` | `electrs`, `sync`          |
| LND        | `lightning` is `lnd`    | `lnd`, `sync-progress`     |

The package reads the chosen server's plaintext Electrum port on the internal bridge and passes it as `ELECTRUM_SERVER`. CoinCounter's Settings then show that server read-only. While the chosen package is not installed, no address is passed, and StartOS shows the missing dependency. With `own`, there is no dependency and the app uses the server entered in its Settings, over TCP or TLS.

For LND, the package mounts the `readonly` directory of LND's `public` volume at `/mnt/lnd`, read-only: LND's read-only macaroon and its TLS certificate, which LND rewrites on each start. It passes LND's REST port on the bridge as `LND_REST_SERVER`, with `LND_MACAROON_FILE` and `LND_TLS_CERT_FILE` naming the two files. StartOS's proxy serves that port with a certificate from the server's root CA, which the exported `tls.cert` carries after LND's own certificate. CoinCounter reads both files on every request, sends the macaroon only over a connection whose certificate chains to one in the file, and shows the node read-only in its Settings. While LND is not installed, there is no mount and no variables, and StartOS shows the missing dependency. LND releases before `0.21.6-beta:2` have no read-only tier, so the dependency requires that release or later.

## Network Access and Interfaces

One HTTP interface, behind StartOS's TLS proxy.

| Interface | Id   | Type | Internal port |
| --------- | ---- | ---- | ------------- |
| Web UI    | `ui` | ui   | 4311          |

The proxy's `X-Forwarded-Proto: https` makes the session cookie Secure. The app refuses writes whose `Origin` names another host, so no allowed-hosts setting is needed.

CoinCounter starts outbound connections of its own: price requests to Kraken, Coinbase, Bitstamp, Bitfinex, bitFlyer, Coincheck, bitbank, Independent Reserve and BTC Markets, and the ECB's reference rates, while fiat values are on; the Electrum server, while a watch-only wallet exists; the LND node, while a wallet follows it; and the mail server, ntfy server or Telegram's Bot API, for each notification channel saved in its Settings.

## Installation and First-Run Flow

CoinCounter has no setup wizard and no default password: until a password is set, nobody can sign in, and the login page tells the user to run Set Password. Install raises Set Password as a critical task.

## Actions

| Action                 | Id                       | Status | Notes                                                                                                                                                                                                                                   |
| ---------------------- | ------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Set Password           | `set-password`           | any    | Generates a 32-character password, applies it with the app's `password` command in a temporary subcontainer as `node`, and shows it once. Signs out every session. Safe to repeat: each run replaces the password.                      |
| Select Electrum Server | `select-electrum-server` | any    | Stores the choice in `store.json`, which restarts the service. Choosing Fulcrum or Electrs makes it a dependency; choosing Settings removes it.                                                                                         |
| Select Lightning Node  | `select-lightning-node`  | any    | Stores the choice in `store.json`, which restarts the service. Choosing LND makes it a dependency and mounts its read-only credentials; choosing Settings removes both.                                                                 |
| Configure SMTP         | `manage-smtp`            | any    | Stores the SDK's standard SMTP choice in `store.json`, which restarts the service: Disabled, the server's SMTP settings with an optional custom From address, or a custom server. The choice reaches the app as the `SMTP_*` variables. |

## Tasks

One task.

| Task         | Severity | Raised when                                      | Cleared by         |
| ------------ | -------- | ------------------------------------------------ | ------------------ |
| Set Password | critical | `/data/password` is absent or empty, on any init | running the action |

## Health Checks

| Check         | Id        | Fails when                                                                                            |
| ------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| Web Interface | `primary` | port 4311 isn't listening: the server hasn't started, or exited (the reason is in the service's logs) |

A failing Electrum or LND connection doesn't affect health: the app shows it on the wallets that depend on it, and Settings can check it.

## Backups and Restore

Both volumes are copied whole. StartOS stops the service first, and SQLite recovers its write-ahead log on the next start as it would after a power cut, so no dump is taken. A restore brings back the wallets, the kept price history, the activity stream, the notification channels, the password, and the Electrum, Lightning and SMTP choices.

## Limitations and Differences

- A Fulcrum or Electrs on this server is reached over plain TCP on the internal bridge; certificate pinning applies only to servers entered in Settings.
- A wallet can follow LND only, not Core Lightning or Eclair.
- Price requests can't go through Tor.
- The web app is in English and Spanish only.

---

## Quick Reference for AI Consumers

```yaml
package_id: coincounter
image: ghcr.io/stupleb/coincounter
architectures: [x86_64, aarch64]
subcontainers: [coincounter]
volumes:
  main: /data
  startos: (package runtime only)
file_models:
  - store.json
  - password
startos_managed_env_vars:
  - PORT
  - ELECTRUM_SERVER
  - LND_REST_SERVER
  - LND_MACAROON_FILE
  - LND_TLS_CERT_FILE
  - SMTP_HOST
  - SMTP_PORT
  - SMTP_SECURITY
  - SMTP_USER
  - SMTP_PASSWORD
  - SMTP_FROM
dependencies: [fulcrum, electrs, lnd]
interfaces:
  ui: { type: ui, port: 4311 }
actions:
  - set-password
  - select-electrum-server
  - select-lightning-node
  - manage-smtp
tasks:
  - { action: set-password, severity: critical }
health_checks:
  - primary
```
