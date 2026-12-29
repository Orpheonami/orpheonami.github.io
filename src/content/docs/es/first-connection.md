---
title: 'Primera conexión'
locale: es
order: 2
---

Antes [instala el demonio](/es/docs/install-daemon/) y déjalo funcionando. El cliente nunca lo arranca ni lo detiene.

Abre **Conexión** en el cliente y elige **Configurar paso a paso**.

1. Elige dónde está el demonio. Un cliente en Windows puede usar un demonio en Linux.
2. Escribe la dirección. HTTP sin cifrar solo se admite para tu propio equipo, como `127.0.0.1:7600`, o el extremo local de un túnel. Para otro equipo, usa una dirección HTTPS.
3. Escribe el token de la API. Tu contraseña de Soulseek se queda en el demonio. Marca **Recordar en este equipo** si quieres guardar la conexión.
4. Elige **Conectar**. Si te pide confiar en un certificado, compara la huella SHA-256 completa con la que el demonio escribió en su registro. Cancela si no coinciden.
5. El resumen muestra si el demonio está conectado a Soulseek.

El token guardado va al llavero del sistema si lo hay, y si no, a un archivo privado.

## Si no conecta

**Revisar la conexión** recorre la dirección, el acceso, la versión de la API, la sesión de Soulseek y el puerto de escucha, y dice qué hacer con cada problema. Mira también los [problemas comunes](/es/docs/troubleshooting/).
