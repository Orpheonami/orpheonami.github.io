---
title: 'Instalar el cliente y conectarlo'
locale: es
order: 2
---

Antes [instala el demonio](/es/docs/install-daemon/) y déjalo funcionando. El cliente nunca lo arranca ni lo detiene.

## Instalar el cliente

La primera beta todavía no ha salido. Vendrá en tres paquetes, para equipos de 64 bits:

- **AppImage**, para sistemas Linux desde 2022, como Ubuntu 22.04, Debian 12 o Fedora 36. Haz el archivo ejecutable y ábrelo.
- **Flatpak**, para cualquier Linux con Flathub, de donde sale lo demás que necesita. Instálalo con `flatpak install --user` y el nombre del archivo.
- **Instalador para Windows** 10 y 11. No está firmado, así que SmartScreen avisa de un editor desconocido. Comprueba antes el archivo y luego elige **Más información** y **Ejecutar de todas formas**.

Cada paquete se publicará con su suma SHA-256, en `SHA256SUMS`. Debe coincidir con la del archivo que tienes:

```sh
sha256sum --ignore-missing -c SHA256SUMS
```

En Windows, con PowerShell:

```powershell
Get-FileHash .\Orpheonami-*-setup.exe
```

Para actualizar, instala el paquete nuevo encima del anterior o reemplaza el AppImage. Los ajustes y las conexiones se conservan. Al desinstalar también se quedan: si quieres borrar el token, usa antes **Olvidar esta conexión**.

## Conectar

Abre **Conexión** en el cliente y elige **Configurar paso a paso**.

1. Elige dónde está el demonio. Un cliente en Windows puede usar un demonio en Linux.
2. Escribe la dirección. HTTP sin cifrar solo se admite para tu propio equipo, como `127.0.0.1:7600`, o el extremo local de un túnel. Para otro equipo, usa una dirección HTTPS.
3. Escribe el token de la API. Tu contraseña de Soulseek se queda en el demonio. Marca **Recordar en este equipo** si quieres guardar la conexión.
4. Elige **Conectar**. Si te pide confiar en un certificado, compara la huella SHA-256 completa con la que el demonio escribió en su registro. Cancela si no coinciden.
5. El resumen muestra si el demonio está conectado a Soulseek.

El token guardado va al llavero del sistema o, en Windows, al Administrador de credenciales. El Flatpak lo guarda cifrado en un archivo propio. Donde no hay llavero, va a un archivo privado.

## Si no conecta

**Revisar la conexión** recorre la dirección, el acceso, la versión de la API, la sesión de Soulseek y el puerto de escucha, y dice qué hacer con cada problema. Mira también los [problemas comunes](/es/docs/troubleshooting/).
