---
plane: Fabric
spotultra_id: "78"
operation_id: Gateways_RestartGateway
capability: gateways/gateways/restart
method: POST
path: /v1/gateways/{gatewayId}/restart
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 78 — Gateways_RestartGateway

## Operation

POST `/v1/gateways/{gatewayId}/restart` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation restarts a specific gateway identified by its ID. Restarting means the gateway's running process is stopped and brought back up again, re-establishing its network connectivity from a clean state. It is a disruptive action: while the restart is in progress, the gateway is unavailable, and any data refreshes, queries, or connections that depend on it will be interrupted or fail until the gateway comes back online.

The operation is a long running operation (LRO). Calling it does not necessarily complete the restart within the initial HTTP request — the service may complete it synchronously or may accept the request and continue the restart in the background, requiring the caller to track completion separately.

The action is limited to a specific gateway type: it is only supported for a vnet (virtual network) data gateway. Calling it against an on-premises data gateway is rejected outright by the service.

## What it returns or changes

On synchronous completion, the service returns 200 OK with no response body, meaning the gateway has already been successfully restarted. On asynchronous acceptance, the service returns 202 Accepted along with three headers: `Location` (a URI to poll for the status of the restart job), `x-ms-operation-id` (the identifier used to track the long-running operation), and `Retry-After` (the number of seconds the caller should wait before polling again). There are no request body parameters beyond the gateway ID in the path — the operation takes no other configurable input.

## Who can call it and at what scope

This operation is scoped to the individual gateway named in the path — it affects only that one gateway's running state, not any other gateway or tenant-wide setting. The caller must hold admin permission for that specific gateway. The required delegated scope is Gateway.ReadWrite.All. It supports calls made as a signed-in user, as well as calls made via a service principal or a managed identity.

## Limitations

This operation is only supported for vnet data gateway. Calling it against an on-premises data gateway returns the error code UnsupportedGatewayType, indicating the operation is not supported for that gateway type. If the gateway ID does not resolve to an existing gateway, the service returns EntityNotFound. If the caller lacks admin permission on the gateway, the service returns InsufficientPermissionsToManageGateway. The service also enforces a rate limit: exceeding it returns 429 Too Many Requests with a Retry-After header indicating how long to wait before retrying.
