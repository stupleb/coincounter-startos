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

The package adds `PORT=4311`; `LOG_LEVEL`, from Set Log Level; `ELECTRUM_SERVER` when Fulcrum or Electrs is chosen; `LND_REST_SERVER`, `LND_MACAROON_FILE` and `LND_TLS_CERT_FILE` when LND is chosen and has published its read-only credentials (see [Dependencies](#dependencies)); `MEMPOOL_URLS` or `BITCOIN_UI_URLS`, and `TOR_SOCKS_SERVER` (see [Dependencies](#dependencies)); and `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURITY`, `SMTP_USER`, `SMTP_PASSWORD` and `SMTP_FROM` for the mail server chosen in Configure SMTP, either the server's own SMTP settings (**System > SMTP**, with an optional custom From address) or a server entered in the action. A change to the server's SMTP settings restarts the service while they're chosen.

## Volume and Data Layout

All of CoinCounter's data is on the `main` volume; the `startos` volume holds the package's own state.

| Volume                                   | Mount point                                              | Holds                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `main`                                   | `/data`                                                  | `coincounter.db` (SQLite, with its `-wal` and `-shm` files), `password`, the sign-in hash, and `tor.json` |
| `startos`                                | (package runtime only)                                   | `store.json`                                                                                              |
| LND's `public`, its `readonly` directory | `/mnt/lnd`, read-only, while LND is chosen and installed | `readonly.macaroon` and LND's `tls.cert`                                                                  |

The `chown` oneshot gives `/data` to `node` on every start, so files restored or written as root stay readable.

## File Models

Three files are read by the package; none is a config file of the app's that the package writes.

- **`store.json`** (`startos` volume): `electrum`, one of `own`, `fulcrum` or `electrs`, written by Select Electrum Server; `lightning`, `own` or `lnd`, written by Select Lightning Node; `smtp`, the SDK's SMTP selection (`disabled`, `system` or `custom`), written by Configure SMTP; `logLevel`, `info` or `debug`, written by Set Log Level; and `explorer`, `mempool`, `start9-bitcoin-ui` or `none`, written by Select Block Explorer. An absent key means `own`, `disabled`, `info` or `none`. Edit it by hand by writing a new file in the same folder and moving it over `store.json`; a valid edit then restarts the service with the new choice. An edit written into the file in place, or one that doesn't parse, can stop the service reacting to it (the logs say `watch aborted`) until the next init: a server restart, an update or Rebuild. A file that doesn't parse keeps the service from starting. Putting a valid one back the same way lets it start with its choices; an init while the file is still broken moves it aside as `store.json.unparseable-<time>` and returns every choice to its default.
- **`password`** (`main` volume): CoinCounter's own file, the scrypt hash its `password` command writes. The package only reads it, to decide whether to raise the Set Password task. Never write it by hand: Set Password applies a password through the app.
- **`tor.json`** (`main` volume): CoinCounter's own file, `{"onionRelays": true}` while its Nostr channel has a relay at a `.onion` address, rewritten at each start and whenever the channel is saved or removed. The package only reads it, to decide whether Tor is a dependency.

Every start passes the environment variables again from `store.json`. `ELECTRUM_SERVER`, the `LND_*` variables and the `SMTP_*` variables take the place of the server, node and mail server entered in the app's Settings without overwriting them, so choosing **Set in CoinCounter's Settings** or **Disabled** again brings back what was entered there.

## Dependencies

CoinCounter has six optional dependencies: the Electrum server chosen in Select Electrum Server, at most one of Fulcrum and Electrs; LND, chosen in Select Lightning Node; the explorer chosen in Select Block Explorer, Mempool or Start9 Bitcoin UI; and Tor, while a Nostr relay needs it.

| Dependency        | Becomes required when             | Health checks it waits on  |
| ----------------- | --------------------------------- | -------------------------- |
| Fulcrum           | `electrum` is `fulcrum`           | `primary`, `sync-progress` |
| Electrs           | `electrum` is `electrs`           | `electrs`, `sync`          |
| LND               | `lightning` is `lnd`              | `lnd`, `sync-progress`     |
| Mempool           | `explorer` is `mempool`           | none: it needn't run       |
| Start9 Bitcoin UI | `explorer` is `start9-bitcoin-ui` | none: it needn't run       |
| Tor               | `tor.json` says so                | `tor`                      |

The package reads the chosen server's plaintext Electrum port on the internal bridge and passes it as `ELECTRUM_SERVER`. CoinCounter's Settings then show that server read-only. While the chosen package is not installed, no address is passed, and StartOS shows the missing dependency. With `own`, there is no dependency and the app uses the server entered in its Settings, over TCP or TLS.

For LND, the package mounts the `readonly` directory of LND's `public` volume at `/mnt/lnd`, read-only: LND's read-only macaroon and its TLS certificate, which LND rewrites on each start. It passes LND's REST port on the bridge as `LND_REST_SERVER`, with `LND_MACAROON_FILE` and `LND_TLS_CERT_FILE` naming the two files. StartOS's proxy serves that port with a certificate from the server's root CA, which the exported `tls.cert` carries after LND's own certificate. CoinCounter reads both files on every request, sends the macaroon only over a connection whose certificate chains to one in the file, and shows the node read-only in its Settings. While LND is not installed, there is no mount and no variables, and StartOS shows the missing dependency. LND publishes the `readonly` directory once its wallet is set up; until then the package checks for it on each start, passes nothing, and logs that LND's wallet must be set up first, so CoinCounter starts without the node. Restart CoinCounter once LND's wallet is set up. The dependency requires an LND release that publishes the read-only tier.

For the explorer chosen in Select Block Explorer, the package passes the addresses of its web interface that a browser can reach, as `MEMPOOL_URLS` for Mempool or `BITCOIN_UI_URLS` for Start9 Bitcoin UI, and a change to them restarts CoinCounter. The dependency asks only that the explorer is installed, so a stopped one raises no warning; while it is not installed, nothing is passed and StartOS shows the missing dependency. Nothing is passed either while the installed explorer is older than the dependency asks: Start9 Bitcoin UI before 1.1.0:0 opens no links. StartOS then shows that it needs an update, and the update restarts CoinCounter with its addresses. The browser links each transaction id and the address on a watch-only wallet's page to the address on its own host, so lookups stay on this server; CoinCounter itself never connects to the explorer. Until Select Block Explorer is run, and with None, nothing is passed and the ids and addresses are plain text. Mempool opens an address only once an indexer is chosen in its Select Indexer action. Start9 Bitcoin UI opens a transaction only when Bitcoin keeps its transaction index, which Fulcrum's package turns on, and an address only while its address lookup is on.

While Tor is installed, the package passes its SOCKS proxy on the bridge as `TOR_SOCKS_SERVER`, which CoinCounter uses only for Nostr relays at `.onion` addresses; every other connection goes direct. Tor becomes a dependency only while `tor.json` says a relay needs it. Saving a `.onion` relay without Tor installed is refused in the app with a message to install and start Tor; installing it restarts CoinCounter with `TOR_SOCKS_SERVER` set.

## Network Access and Interfaces

One HTTP interface, behind StartOS's TLS proxy.

| Interface | Id   | Type | Internal port |
| --------- | ---- | ---- | ------------- |
| Web UI    | `ui` | ui   | 4311          |

The proxy's `X-Forwarded-Proto: https` makes the session cookie Secure. The app refuses writes whose `Origin` names another host, so no allowed-hosts setting is needed.

CoinCounter starts outbound connections of its own: price requests to Kraken, Coinbase, Bitstamp, Bitfinex, bitFlyer, Coincheck, bitbank, Independent Reserve and BTC Markets, and the ECB's reference rates, while fiat values are on; the Electrum server, while a watch-only wallet exists; the LND node, while a wallet follows it; and the mail server, ntfy server, Telegram's Bot API or Nostr relays, `.onion` ones through Tor, for each notification channel saved in its Settings.

## Installation and First-Run Flow

CoinCounter has no setup wizard and no default password: until a password is set, nobody can sign in, and the login page tells the user to run Set Password. Install raises Set Password as a critical task.

## Actions

Six actions, all user-facing. Each one that changes a stored choice restarts the service, which takes a few seconds; Set Password does not.

| Action                 | When to run it                                                                                           | What it changes                                                                                                                                                                       | Repeat safety                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Set Password           | At install, as its task asks, and whenever the password is lost                                          | Writes a new hash to `/data/password` through the app's `password` command, in a temporary subcontainer as `node`, and signs out every session. Shows the 32-character password once. | Safe: each run replaces the password  |
| Select Electrum Server | To have watch-only wallets read Fulcrum or Electrs on this server, or a server entered in Settings       | `electrum` in `store.json`. Fulcrum or Electrs becomes a required dependency, and `ELECTRUM_SERVER` points at it                                                                      | Safe: the same choice changes nothing |
| Select Lightning Node  | To have a wallet follow LND on this server, or a node entered in Settings                                | `lightning` in `store.json`. LND becomes a required dependency, and its read-only credentials are mounted once published                                                              | Safe: the same choice changes nothing |
| Select Block Explorer  | To have transaction ids and addresses open in Mempool or Start9 Bitcoin UI on this server, or not at all | `explorer` in `store.json`. The explorer becomes a required dependency, and `MEMPOOL_URLS` or `BITCOIN_UI_URLS` points at it; None removes both                                       | Safe: the same choice changes nothing |
| Configure SMTP         | Before setting up email notifications, or when the mail server changes                                   | `smtp` in `store.json`, passed as the `SMTP_*` variables                                                                                                                              | Safe: the same choice changes nothing |
| Set Log Level          | While troubleshooting a sync, a connection or a notification: Debug. Afterwards: Normal                  | `logLevel` in `store.json`, passed as `LOG_LEVEL`                                                                                                                                     | Safe: the same choice changes nothing |

## Tasks

CoinCounter raises two tasks. The password task blocks the service until done; the explorer task is optional.

| Task                  | Severity | Raised when                                                                                                                                     | Cleared by                                                      |
| --------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Set Password          | critical | `/data/password` is absent or empty, on any init                                                                                                | running the action                                              |
| Select Block Explorer | optional | once, on the update from a release before 0.4.3, if Mempool is installed; prefilled with Mempool, so a user who had Mempool links can keep them | running the action, dismissing it, or Mempool being uninstalled |

The password task comes back at the next init if `/data/password` is emptied.

## Health Checks

One check, on the web interface. Problems reaching the Electrum server or LND show in the app and in the logs, not here.

| Check         | Id        | Probes                | Grace period | A failure means                                                                             |
| ------------- | --------- | --------------------- | ------------ | ------------------------------------------------------------------------------------------- |
| Web Interface | `primary` | port 4311, every 30 s | 10 s         | the server hasn't started yet or exited; the reason is the last lines of the service's logs |

The logs carry a line, `<area>: <what happened>`, for each sync with the Electrum server (`electrum:`) and each reading of LND (`lnd:`), with how long it took or the cause of a failure, such as `ECONNREFUSED` or `no answer in 15 s`; each notification sent or failed (`notify:`); price refreshes (`prices:`); sign-ins and wrong passwords (`auth:`); and applied migrations (`database:`). The first lines after a start name the version, where the Electrum server, LND node and mail server are set, and the explorer: `explorer: Mempool, 3 addresses` or `explorer: none`. The second means Select Block Explorer has not been run or was run with None, or the chosen explorer is not installed, has no address yet, or is older than the dependency asks (Mempool before 3.2.1:9, Start9 Bitcoin UI before 1.1.0:0). With Set Log Level on Debug, every request to them and to CoinCounter's own API is logged too. No line carries amounts, wallet addresses, keys or secrets.

## Backups and Restore

Both volumes are copied whole. StartOS stops the service first, and SQLite recovers its write-ahead log on the next start as it would after a power cut, so no dump is taken. A restore brings back the wallets, the kept price history, the activity stream, the notification channels, the password, and the Electrum, Lightning, SMTP and block explorer choices. A restored explorer choice that the server doesn't have shows as a missing dependency; installing it, or choosing None in Select Block Explorer, clears it.

A backup is as sensitive as the service: its public keys, descriptors and addresses reveal the watched wallets' whole history, though they can't spend, and it holds the notification channels' secrets (the mail password, the ntfy and Telegram tokens, the Nostr sender key) and an LND macaroon entered in Settings.

## Limitations and Differences

What works differently on StartOS, or not at all.

1. A Fulcrum or Electrs on this server is reached over plain TCP on the internal bridge; certificate pinning applies only to servers entered in Settings.
2. A wallet can follow LND only, not Core Lightning or Eclair.
3. Price requests can't go through Tor.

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
  - tor.json
startos_managed_env_vars:
  - PORT
  - LOG_LEVEL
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
  - MEMPOOL_URLS
  - BITCOIN_UI_URLS
  - TOR_SOCKS_SERVER
dependencies: [fulcrum, electrs, lnd, mempool, start9-bitcoin-ui, tor]
interfaces:
  ui: { type: ui, port: 4311 }
actions:
  - set-password
  - select-electrum-server
  - select-lightning-node
  - select-block-explorer
  - manage-smtp
  - set-log-level
tasks:
  - { action: set-password, severity: critical }
  - { action: select-block-explorer, severity: optional }
health_checks:
  - primary
```
