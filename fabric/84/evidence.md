---
plane: Fabric
spotultra_id: "84"
operation_id: Gateways_ShutdownGateway
capability: gateways/gateways/shutdown
method: POST
path: /v1/gateways/{gatewayId}/shutdown
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 84 — Gateways_ShutdownGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "84"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Permissions: The caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}/shutdown"]["post"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All (`paths["/v1/gateways/{gatewayId}/shutdown"]["post"].description`)
Limitations: This operation is only supported for vnet data gateway. (`paths["/v1/gateways/{gatewayId}/shutdown"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/shutdown-gateway

Shuts down the specified gateway. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/shutdown
URI Parameters: gatewayId (path, required, string uuid) — The ID of the gateway.
Responses: `200 OK` once the gateway has been shut down; `202 Accepted` when the shutdown has been started, with the headers `Location` (string), `x-ms-operation-id` (string) and `Retry-After` (integer); `429 Too Many Requests` when the service's rate limit is exceeded, with a `Retry-After` header. For any other status the service sends an error response, and the error codes it commonly carries include `EntityNotFound` (no such resource exists), `InsufficientPermissionsToManageGateway` (the caller lacks the permissions needed to manage the gateway) and `UnsupportedGatewayType` (on-premises data gateways do not support this operation).
The 202 response carries the headers `Location` (the operation URL, https://api.fabric.microsoft.com/v1/operations/{operationId}), `x-ms-operation-id` (the operation ID) and `Retry-After` (seconds to wait before polling).
