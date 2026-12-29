---
title: 'Problemas comunes'
locale: es
order: 4
---

## El demonio dice que su sesión fue reemplazada

Otro programa entró con la misma cuenta de Soulseek. El demonio no reconecta solo. Cierra el otro programa y reinicia el demonio.

## Soulseek rechaza el inicio de sesión

Revisa `SLSK_USER` y `SLSK_PASS` y reinicia el demonio.

## El token es rechazado

Usa el valor de `ORPHEONAMI_API_TOKEN` o un token creado para ese dispositivo. Tras diez tokens erróneos en un minuto, el demonio rechaza esa dirección hasta que pase el minuto.

## El cliente no llega a otro equipo

La API escucha en `127.0.0.1` por defecto. Mira [administración](/es/docs/administration/) para abrirla con TLS.

## Los demás no pueden descargar de mí

Define `ORPHEONAMI_LISTEN_PORT` y reenvía ese puerto TCP desde tu router al equipo del demonio. Luego comprueba que la carpeta aparece en **Compartidos**.

## Las descargas esperan después de un corte

Es lo que deben hacer. Sin sesión con Soulseek, las descargas esperan y siguen solas cuando vuelve.

## Una descarga falló porque el disco está lleno

Libera espacio en el equipo del demonio y elige **Reintentar**. Sigue desde donde iba.

## Pedir ayuda

**Informe para compartir**, en **Revisar la conexión**, guarda un archivo pequeño con versiones y resultados, sin tu dirección, token ni cuenta. El registro de depuración es distinto: incluye tus búsquedas, descargas y la dirección del demonio, así que léelo antes de compartirlo.
