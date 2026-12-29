---
title: 'Instalar el demonio'
locale: es
order: 1
---

El demonio es la parte que sigue conectada a Soulseek y descarga los archivos. Funciona en Linux. El cliente de escritorio se conecta a él.

Necesitas una cuenta de Soulseek que nada más esté usando. Si otro programa entra con la misma cuenta, el demonio pierde la sesión.

## Con Docker Compose

Sirve para un solo equipo. Necesita Docker Compose 2.30 o más nuevo y la carpeta `contrib/compose` del código del demonio.

1. Copia esa carpeta donde quieras y entra en ella.
2. Crea las dos carpetas en las que escribe el demonio:

```sh
mkdir config downloads
```

3. Crea el archivo de credenciales y complétalo, sin comillas en los valores. `openssl rand -hex 24` genera un buen token para la API.

```sh
cp credentials.example credentials.env
chmod 600 credentials.env
```

4. Si `id -u` o `id -g` no es `1000`, escribe los tuyos en un archivo `.env`, como `ORPHEONAMI_UID` y `ORPHEONAMI_GID`.
5. Construye la imagen en la raíz del código, porque no hay una pública, y añade `ORPHEONAMI_IMAGE=orpheonami-daemon:local` a `.env`:

```sh
docker build -t orpheonami-daemon:local .
```

6. Arráncalo desde tu carpeta y lee lo que dice:

```sh
docker compose up -d
docker compose logs -f
```

La API queda en `127.0.0.1:7600`, solo desde ese equipo.

## Con systemd

Ejecuta el demonio como un servicio de tu usuario. Necesita Go 1.27 o más nuevo.

1. Compílalo y copia el archivo del servicio:

```sh
mkdir -p ~/.local/bin ~/.config/systemd/user
go build -o ~/.local/bin/orpheonami-daemon ./cmd/daemon
cp contrib/systemd/orpheonami-daemon.service ~/.config/systemd/user/
```

2. Pon `SLSK_USER`, `SLSK_PASS` y `ORPHEONAMI_API_TOKEN` en `~/.config/soulseek-daemon/credentials.env`, legible solo por ti. Los demás ajustes van en `daemon.env`, al lado. Usa líneas `CLAVE=valor`: sin comillas, sin `export` ni variables.
3. Arráncalo:

```sh
systemctl --user daemon-reload
systemctl --user enable --now orpheonami-daemon
journalctl --user -u orpheonami-daemon -f
```

Para que siga funcionando sin tu sesión abierta, ejecuta `loginctl enable-linger $USER`.

Hay además un servicio para un servidor, `orpheonami-daemon.system.service`. Todavía no se ha probado en un servidor real.

## En Kubernetes

El chart de Helm está en `contrib/helm/orpheonami-daemon`. Ejecuta una sola réplica, porque Soulseek admite una sesión por cuenta, y guarda los ajustes y las descargas en dos volúmenes.

1. Crea el Secret con las credenciales:

```sh
kubectl create secret generic orpheonami-credentials \
  --from-literal=SLSK_USER=... --from-literal=SLSK_PASS=... \
  --from-literal=ORPHEONAMI_API_TOKEN="$(openssl rand -hex 24)"
```

2. Instálalo desde la raíz del código, con la imagen que construiste y subiste:

```sh
helm install orpheonami ./contrib/helm/orpheonami-daemon \
  --set image.repository=... --set image.tag=...
```

3. Para poder subir, activa `peerPort.enabled` y reenvía ese puerto desde tu router al nodo.

Para ofrecer carpetas del nodo, ponlas en `shares`. Se montan en solo lectura y después las compartes desde el cliente. El README del chart explica lo demás.

## Después

Haz la [primera conexión](/es/docs/first-connection/) desde el cliente.
