---
title: 'Administración'
locale: es
order: 5
---

## Demonio en otro equipo

Por defecto la API escucha solo en `127.0.0.1:7600`. Hay dos formas de llegar desde fuera: un túnel a esa dirección o HTTPS.

Para HTTPS con un certificado creado por el propio demonio:

```sh
ORPHEONAMI_TLS=self
ORPHEONAMI_TLS_NAMES=daemon.example.org
ORPHEONAMI_API_ADDR=0.0.0.0:7600
```

El demonio escribe en su registro la huella SHA-256 del certificado, para compararla en el cliente. Con un certificado propio, define `ORPHEONAMI_TLS_CERT` y `ORPHEONAMI_TLS_KEY`. No sirvas la API por HTTP sin cifrar en una red.

## Un token por dispositivo

Da a cada dispositivo su token. Solo el token principal puede crearlos, y cada uno se muestra una vez:

```sh
curl -X PUT -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  http://127.0.0.1:7600/api/v1/tokens/portatil
```

Una petición `DELETE` a la misma dirección lo revoca y cierra su conexión en vivo.

## Puertos

- `7600/TCP`: la API, para tus dispositivos.
- `2234/TCP`: conexiones de otros usuarios de Soulseek, definido con `ORPHEONAMI_LISTEN_PORT`. Reenvíalo en tu router para poder subir.

`ORPHEONAMI_PORT_MAPPING=auto` pide el reenvío al router con UPnP o NAT-PMP. Está apagado por defecto.

## Descargas y carpetas compartidas

`ORPHEONAMI_DOWNLOAD_DIR` activa las descargas y define dónde van. Las carpetas se comparten desde el cliente. El demonio rechaza la raíz del disco, tu carpeta personal y las carpetas ocultas.

## Actualizar

Con Docker Compose, construye la imagen nueva y ejecuta `docker compose up -d`. Con systemd, vuelve a compilar y reinicia el servicio. Los ajustes y las descargas se quedan donde están.

`orpheonami-daemon --version` muestra la versión y la revisión de la API. El cliente avisa cuando no coinciden.
