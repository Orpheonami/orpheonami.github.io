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

El token de un dispositivo puede hacer todo menos gestionar tokens: leer tus mensajes, cambiar los ajustes y compartir cualquier carpeta que el demonio pueda leer. Dáselo solo a dispositivos de confianza.

## Puertos

- `7600/TCP`: la API, para tus dispositivos.
- `2234/TCP`: conexiones de otros usuarios de Soulseek, definido con `ORPHEONAMI_LISTEN_PORT`. Reenvíalo en tu router para poder subir.

`ORPHEONAMI_PORT_MAPPING=auto` pide el reenvío al router con UPnP o NAT-PMP. Está apagado por defecto.

## Descargas y carpetas compartidas

`ORPHEONAMI_DOWNLOAD_DIR` activa las descargas y define dónde van. Las carpetas se comparten desde el cliente. El demonio rechaza la raíz del disco, tu carpeta personal, las carpetas ocultas y la suya propia.

## Copia de seguridad

Dos cosas guardan todo lo que no se puede rehacer:

- La carpeta `orpheonami`, con los ajustes, amigos, mensajes y tokens. Está en `~/.config` con systemd, en `config` con Docker Compose y en el volumen `config` con Helm.
- `.orpheonami-downloads.json`, la lista de descargas, dentro de la carpeta de descargas.

Cópialas con el demonio detenido. Con systemd:

```sh
systemctl --user stop orpheonami-daemon
umask 077
tar -C ~/.config -czf orpheonami-config.tar.gz orpheonami
tar -C /ruta/a/descargas -czf orpheonami-downloads.tar.gz .orpheonami-downloads.json
systemctl --user start orpheonami-daemon
```

La copia lleva tus mensajes sin cifrar, así que guárdala en privado. Tu contraseña de Soulseek no va en ella.

Para restaurar, detén el demonio, aparta la carpeta `orpheonami` actual, extrae los dos archivos donde estaban y vuelve a arrancarlo:

```sh
tar -C ~/.config -xzf orpheonami-config.tar.gz
tar -C /ruta/a/descargas -xzf orpheonami-downloads.tar.gz
```

Tus dispositivos conservan sus tokens. Un token revocado después de la copia vuelve a servir, así que revócalo otra vez. `contrib/BACKUP.md` explica todos los casos, también cómo volver a una versión anterior.

## Actualizar

Haz antes una copia de seguridad. Con Docker Compose, construye la imagen nueva y ejecuta `docker compose up -d`. Con systemd, vuelve a compilar y reinicia el servicio. Los ajustes y las descargas se quedan donde están.

`orpheonami-daemon --version` muestra la versión y la revisión de la API. El cliente avisa cuando no coinciden.
