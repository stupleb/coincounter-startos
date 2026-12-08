# CoinCounter

## Documentation

- [CoinCounter README](https://github.com/stupleb/coincounter/blob/master/README.md) — what CoinCounter does and how it's configured
- [How CoinCounter works](https://github.com/stupleb/coincounter/blob/master/ARCHITECTURE.md) — balances, moves, prices, watch-only wallets and sign-in in detail

## Getting set up

1. Run **Set Password** and copy the password it shows.
2. Open the **Web Interface** and sign in with it.
3. Add your wallets: by hand, with a balance on a date, or watch-only from a public key.

## Using CoinCounter

### Watch-only wallets

A watch-only wallet reads its transactions from an Electrum server.

- **Fulcrum or Electrs on this server:** install it and let it finish syncing, then run **Select Electrum Server** and choose it. CoinCounter's **Settings** then show that server and can't change it.
- **A server you run elsewhere:** in **Select Electrum Server**, choose **Set in CoinCounter's Settings**, then enter it under **Settings → Electrum server** and click **Check and save**.

### Actions

- **Set Password:** makes a new password and signs out every browser. Run it again whenever you lose the password.
- **Select Electrum Server:** chooses the server watch-only wallets read from.

### Prices and your IP address

While **Show the value in fiat currencies** is on in **Settings**, CoinCounter asks exchanges for bitcoin prices. If you publish CoinCounter through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too, or those exchanges see your home IP. If you use the tunnel for another reason, there's nothing to change.
