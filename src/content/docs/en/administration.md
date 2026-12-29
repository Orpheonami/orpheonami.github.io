---
title: 'Administration'
locale: en
order: 5
---

## Daemon on another computer

By default the API listens only on `127.0.0.1:7600`. There are two ways to reach it from elsewhere: a tunnel to that address, or HTTPS.

For HTTPS with a certificate the daemon makes itself:

```sh
ORPHEONAMI_TLS=self
ORPHEONAMI_TLS_NAMES=daemon.example.org
ORPHEONAMI_API_ADDR=0.0.0.0:7600
```

The daemon writes the certificate's SHA-256 fingerprint in its log, to compare in the client. For your own certificate, set `ORPHEONAMI_TLS_CERT` and `ORPHEONAMI_TLS_KEY`. Never serve the API over plain HTTP on a network.

## Tokens per device

Give each device its own token. Only the main token can make them, and each one is shown once:

```sh
curl -X PUT -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  http://127.0.0.1:7600/api/v1/tokens/laptop
```

A `DELETE` request to the same address revokes it and closes its live connection.

## Ports

- `7600/TCP`: the API, for your own devices.
- `2234/TCP`: connections from other Soulseek users, set with `ORPHEONAMI_LISTEN_PORT`. Forward it in your router to be able to upload.

`ORPHEONAMI_PORT_MAPPING=auto` asks the router for the forward with UPnP or NAT-PMP. It is off by default.

## Downloads and shared folders

`ORPHEONAMI_DOWNLOAD_DIR` turns downloads on and sets where files go. Folders are shared from the client. The daemon refuses the root of the disk, your home folder and hidden folders.

## Updating

With Docker Compose, build the new image and run `docker compose up -d`. With systemd, build the program again and restart the service. Settings and downloads stay where they are.

`orpheonami-daemon --version` prints the version and the API revision. The client says when the two do not match.
