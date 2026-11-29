---
plane: Fabric
spotultra_id: "70"
operation_id: Gateways_DeleteGateway
capability: gateways/gateways/delete
method: DELETE
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 70 — Gateways_DeleteGateway

## Operation

DELETE `/v1/gateways/{gatewayId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a single gateway, identified by its gateway ID, from Microsoft Fabric. The gateway ID is supplied as a path parameter and must be a valid UUID. There is no request body.

This is a destructive, irreversible action: once the delete call succeeds, the gateway registration is removed from the tenant. There is no soft-delete, undo, or restore path described in the spec — deleting a gateway is a one-way operation, and any data source connections, workspace bindings, or scheduled refreshes that depend on the gateway will be affected once it is gone.

A successful call returns no response body — the operation either completes or fails.

## What it returns or changes

On success (HTTP 200), the response body is empty; the only observable effect is that the gateway with the given ID no longer exists in Fabric. There are no optional parameters beyond the required `gatewayId` path parameter, so nothing about the deletion's scope or behavior can be tuned by the caller — it either deletes the named gateway or fails.

If the gateway cannot be found, the API returns an `EntityNotFound` error. If the caller lacks sufficient rights, it returns an `InsufficientPermissionsToManageGateway` error. Both error responses use the common `ErrorResponse` schema, which includes a human-readable `message`, an `errorCode`, an optional `requestId`, an `isRetriable` flag, and optional `moreDetails`.

## Who can call it and at what scope

This operation is scoped to a single named gateway, not the tenant as a whole: the caller must have admin permission for that specific gateway (gateway-level admin, not necessarily a tenant-wide administrator role). The call requires the `Gateway.ReadWrite.All` delegated scope. Supported callers are users, service principals, and managed identities — all three identity types are permitted to invoke this operation, provided they hold the required gateway admin permission and scope.

## Limitations

The service enforces a rate limit; if exceeded, the API returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying. No pagination applies (this is a single-resource delete). No preview/beta flag or plan restriction is stated in the spec or documentation.
