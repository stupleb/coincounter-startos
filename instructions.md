# CoinCounter

## Documentation

- [CoinCounter README](https://github.com/stupleb/coincounter/blob/master/README.md) — what CoinCounter does and how it's configured
- [How CoinCounter works](https://github.com/stupleb/coincounter/blob/master/ARCHITECTURE.md) — balances, moves, prices, watch-only wallets and sign-in in detail

## Getting set up

1. Run **Set Password** and copy the password it shows.
2. Open the **Web Interface** and sign in with it.
3. Add your wallets: by hand, with a balance on a date, watch-only from a public key, or following your LND node.

## Using CoinCounter

### Watch-only wallets

A watch-only wallet reads its transactions from an Electrum server.

- **Fulcrum or Electrs on this server:** install it and let it finish syncing, then run **Select Electrum Server** and choose it. CoinCounter's **Settings** then show that server and can't change it.
- **A server you run elsewhere:** in **Select Electrum Server**, choose **Set in CoinCounter's Settings**, then enter it under **Settings → Electrum server** and click **Check and save**.

### Your LND node

A wallet can follow your LND node: the bitcoin in its on-chain wallet and its side of every channel, including channels still opening or closing. CoinCounter uses LND's read-only macaroon, so it can't spend or change anything on the node.

- **LND on this server:** run **Select Lightning Node** and choose **LND on this server**.
- **A node you run elsewhere:** in **Select Lightning Node**, choose **Set in CoinCounter's Settings**, then enter the node's REST address, its read-only macaroon and the contents of its `tls.cert` under **Settings → LND node** and click **Check and save**. CoinCounter only talks to a node that presents that certificate. To change the node later, click **Remove** and enter it again.

Then add a wallet, or edit one you keep by hand, set its **Type** to **Lightning wallet** and turn on **Balance from your LND node**. A wallet kept by hand keeps its history so far. From then on CoinCounter records the node's balance each day.

### Actions

- **Set Password:** makes a new password and signs out every browser. Run it again whenever you lose the password.
- **Select Electrum Server:** chooses the server watch-only wallets read from.
- **Select Lightning Node:** chooses the LND node a wallet can follow.

### Prices and your IP address

While **Show the value in fiat currencies** is on in **Settings**, CoinCounter asks exchanges for bitcoin prices. If you publish CoinCounter through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too, or those exchanges see your home IP. If you use the tunnel for another reason, there's nothing to change.
