---
title: 'Install the daemon'
locale: en
order: 1
---

The daemon is the part that stays connected to Soulseek and downloads the files. It runs on Linux. The desktop client connects to it.

You need a Soulseek account that nothing else is using. A second program signing in with the same account ends the daemon's session.

## With Docker Compose

This suits one computer. It needs Docker Compose 2.30 or newer, and the `contrib/compose` folder of the daemon's source.

1. Copy that folder somewhere of your own and enter it.
2. Create the two folders the daemon writes to:

```sh
mkdir config downloads
```

3. Create the credentials file and fill it in, with no quotes around the values. `openssl rand -hex 24` makes a good API token.

```sh
cp credentials.example credentials.env
chmod 600 credentials.env
```

4. If `id -u` or `id -g` is not `1000`, write yours in a file named `.env`, as `ORPHEONAMI_UID` and `ORPHEONAMI_GID`.
5. Build the image at the root of the source, since there is no public one, and add `ORPHEONAMI_IMAGE=orpheonami-daemon:local` to `.env`:

```sh
docker build -t orpheonami-daemon:local .
```

6. Start it from your folder and read what it says:

```sh
docker compose up -d
docker compose logs -f
```

The API is now at `127.0.0.1:7600`, only from that computer.

## With systemd

This runs the daemon as a service of your user. It needs Go 1.27 or newer.

1. Build it and copy the service file:

```sh
mkdir -p ~/.local/bin ~/.config/systemd/user
go build -o ~/.local/bin/orpheonami-daemon ./cmd/daemon
cp contrib/systemd/orpheonami-daemon.service ~/.config/systemd/user/
```

2. Put `SLSK_USER`, `SLSK_PASS` and `ORPHEONAMI_API_TOKEN` in `~/.config/soulseek-daemon/credentials.env`, readable only by you. Other settings go in `daemon.env` beside it. Use plain `KEY=value` lines: no quotes, no `export`, no variables.
3. Start it:

```sh
systemctl --user daemon-reload
systemctl --user enable --now orpheonami-daemon
journalctl --user -u orpheonami-daemon -f
```

To keep it running when you are logged out, run `loginctl enable-linger $USER`.

There is also a service file for a server, `orpheonami-daemon.system.service`. It has not been tested on a real server yet.

## On Kubernetes

The Helm chart is in `contrib/helm/orpheonami-daemon`. It runs one replica, because Soulseek allows one session per account, and keeps the settings and the downloads in two volumes.

1. Create the Secret with the credentials:

```sh
kubectl create secret generic orpheonami-credentials \
  --from-literal=SLSK_USER=... --from-literal=SLSK_PASS=... \
  --from-literal=ORPHEONAMI_API_TOKEN="$(openssl rand -hex 24)"
```

2. Install it from the root of the source, with the image you built and pushed:

```sh
helm install orpheonami ./contrib/helm/orpheonami-daemon \
  --set image.repository=... --set image.tag=...
```

3. To upload, set `peerPort.enabled` and forward that port from your router to the node.

To offer folders of the node, list them in `shares`. They are mounted read-only, and then you share them from the client. The README of the chart explains the rest.

## Next

Make the [first connection](/en/docs/first-connection/) from the client.
