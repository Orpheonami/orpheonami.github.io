---
title: 'API REST y WebSocket'
locale: es
order: 6
---

El cliente habla con el demonio por esta API, y tú también puedes. El contrato completo es `api/openapi.yaml` (OpenAPI 3.0.3), en el código del demonio. Esta página es un resumen.

## Acceso

Todo, salvo `GET /healthz`, necesita `Authorization: Bearer <token>`.

```sh
curl -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  http://127.0.0.1:7600/api/v1/status

curl -X POST -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  -d '{"query": "miles davis kind of blue"}' \
  http://127.0.0.1:7600/api/v1/searches
```

`GET /api/v1/version` informa la versión, la revisión de la API y lo que el demonio sabe hacer.

## Rutas principales

Todas bajo `/api/v1`.

- Demonio: `/version`, `/status`, `/server`, `/rooms`
- Búsqueda: `/searches`, `/wishlist`
- Usuarios: `/users/{name}` y su información, compartidos, gustos e imagen
- Personas: `/friends`, `/blocked`, `/peer-policy`
- Chat: `/joined-rooms`, `/private-rooms`, `/conversations`
- Transferencias: `/downloads`, `/uploads`
- Compartir: `/shares`
- Ajustes: `/settings`, `/upload-limits`, `/tokens`
- Perfil: `/profile/picture`, `/interests`
- Métricas para Prometheus: `/metrics`

## Eventos en vivo

`GET /api/v1/events` es un WebSocket. Cada mensaje es un evento en JSON. El token va en la cabecera `Authorization` al abrir la conexión. Los eventos no se repiten: lee el estado con `GET` después de conectar. Un token revocado cierra la conexión con el código 4401.
