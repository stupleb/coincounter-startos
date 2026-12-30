# CoinCounter

## Documentation

- [How CoinCounter works](https://github.com/stupleb/coincounter/blob/master/ARCHITECTURE.md) — balances, moves, prices, watch-only wallets and sign-in in detail

## Getting set up

1. Run **Set Password** and copy the password it shows.
2. Open the **Web Interface** and sign in with it.
3. Add your wallets: by hand, with a balance on a date, watch-only from a descriptor, public key or address, or following your LND node.

## Using CoinCounter

### Watch-only wallets

A watch-only wallet reads its transactions from an Electrum server.

- **Fulcrum or Electrs on this server:** install it and let it finish syncing, then run **Select Electrum Server** and choose it. CoinCounter's **Settings** then show that server and can't change it.
- **A server you run elsewhere:** in **Select Electrum Server**, choose **Set in CoinCounter's Settings**, then enter it under **Settings → Electrum server** and click **Check and save**.

To have the transaction ids and the address on a watch-only wallet's page open in Mempool or Start9 Bitcoin UI on this server, install it and run **Select Block Explorer**. Mempool opens an address once an indexer is chosen in its **Select Indexer** action. Start9 Bitcoin UI needs version 1.1.0 or newer. It opens a transaction when Bitcoin keeps its transaction index, which Fulcrum turns on, and an address once its **Enable Address Lookup** action has been run.

### Your LND node

A wallet can follow your LND node: the bitcoin in its on-chain wallet and its side of every channel, including channels still opening or closing. CoinCounter uses LND's read-only macaroon, so it can't spend or change anything on the node.

- **LND on this server:** set up LND's wallet, then run **Select Lightning Node** and choose **LND on this server**. If LND's wallet is set up after that, restart CoinCounter.
- **A node you run elsewhere:** in **Select Lightning Node**, choose **Set in CoinCounter's Settings**, then enter the node's REST address, its read-only macaroon and the contents of its `tls.cert` under **Settings → LND node** and click **Check and save**. CoinCounter only talks to a node that presents that certificate. To change the node later, click **Remove** and enter it again.

Then add a wallet, or edit one you keep by hand, set its **Type** to **Lightning wallet** and turn on **Balance from your LND node on this server** (or **Balance from your LND node**, for one entered in **Settings**). One wallet can follow the node, archived or not. A wallet kept by hand keeps its history so far. From then on CoinCounter records the node's balance each day.

### Notifications

The bell at the top of CoinCounter lists what has happened, newest first. CoinCounter can also send you a message when a watch-only wallet receives or sends bitcoin (once when it's seen, again when it confirms), when your LND node receives or sends bitcoin, on-chain or over Lightning, or opens or closes a channel, or when a wallet hasn't synced for 10 minutes. A channel can also send **A summary each Monday** or **A summary on the 1st of each month**: the total at the end of the week or month, and how much it changed.

Set it up under **Settings → Notifications**, by email, ntfy, Telegram or Nostr, and click **Check and save**: CoinCounter sends a test message and saves the channel only if it arrives. For email, choose a mail server with **Configure SMTP**: this server's SMTP settings (set under **System > SMTP**) or your own. Or leave it **Disabled** and enter a mail server in **Settings → Notifications**. To stop messages about one wallet, edit it and turn off **Send notifications about this wallet**.

For Nostr, enter your npub and one or more relays. Messages arrive as encrypted direct messages from CoinCounter's own key, whose npub the form shows and whose nsec **Show its nsec** reveals, and also go to the relays your npub lists for direct messages. Each message is wrapped by a one-time key, so a relay that takes events only from listed keys turns them away: on your own relay, allow events that tag your npub as well. A `.onion` relay needs Tor installed and running on this server.

### Signing out

To have browsers sign out after a time without activity, choose how long under **Settings → Sign-in → Sign out after inactivity**.

### Actions

- **Set Password:** makes a new password and signs out every browser. Run it again whenever you lose the password.
- **Select Electrum Server:** chooses the server watch-only wallets read from.
- **Select Lightning Node:** chooses the LND node a wallet can follow.
- **Select Block Explorer:** chooses where transaction ids and addresses open: Mempool or Start9 Bitcoin UI, or **None** to turn the links off.
- **Configure SMTP:** chooses the mail server email notifications are sent through.
- **Set Log Level:** choose **Debug** while you troubleshoot a sync, a connection or a notification, and the service's logs show every request; switch back to **Normal** afterwards.

### Connections CoinCounter makes and your IP address

CoinCounter connects out on its own: to exchanges for bitcoin prices and to the European Central Bank for exchange rates while **Show the value in fiat currencies** is on in **Settings**, to the ntfy server, Telegram, a mail server or Nostr relays entered in **Settings → Notifications** when it sends a notification, and to an Electrum server or LND node entered in **Settings**. If you publish CoinCounter through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too, or those servers see your home IP. If you use the tunnel for another reason, there's nothing to change.
