---
title: 'REST and WebSocket API'
locale: en
order: 6
---

The client talks to the daemon through this API, and you can too. The full contract is `api/openapi.yaml` (OpenAPI 3.0.3) in the daemon's source. This page is a summary.

## Access

Everything except `GET /healthz` needs `Authorization: Bearer <token>`.

```sh
curl -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  http://127.0.0.1:7600/api/v1/status

curl -X POST -H "Authorization: Bearer $ORPHEONAMI_API_TOKEN" \
  -d '{"query": "miles davis kind of blue"}' \
  http://127.0.0.1:7600/api/v1/searches
```

`GET /api/v1/version` reports the release, the API revision and what the daemon can do.

## Main routes

All under `/api/v1`.

- Daemon: `/version`, `/status`, `/server`, `/rooms`
- Search: `/searches`, `/wishlist`
- Users: `/users/{name}` and its info, shares, interests and picture
- People: `/friends`, `/blocked`, `/peer-policy`
- Chat: `/joined-rooms`, `/private-rooms`, `/conversations`
- Transfers: `/downloads`, `/uploads`
- Sharing: `/shares`
- Settings: `/settings`, `/upload-limits`, `/tokens`
- Profile: `/profile/picture`, `/interests`
- Metrics for Prometheus: `/metrics`

## Live events

`GET /api/v1/events` is a WebSocket. Each message is one event in JSON. The token goes in the `Authorization` header when the connection opens. Events are not repeated, so read the current state with `GET` after connecting. A revoked token closes the connection with code 4401.
