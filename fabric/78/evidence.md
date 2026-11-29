---
plane: Fabric
spotultra_id: "78"
operation_id: Gateways_RestartGateway
capability: gateways/gateways/restart
method: POST
path: /v1/gateways/{gatewayId}/restart
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 78 — Gateways_RestartGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "78"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Permissions: The caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}/restart"]["post"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All (`paths["/v1/gateways/{gatewayId}/restart"]["post"].description`)
Limitations: This operation is only supported for vnet data gateway. (`paths["/v1/gateways/{gatewayId}/restart"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/restart-gateway

Restarts the specified gateway. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/restart
URI Parameters: gatewayId (path, required, string/uuid) — The ID of the gateway.
Responses: `200` means the gateway finished restarting; `202` means the restart has started and is still running, and it carries `Location`, `x-ms-operation-id` and `Retry-After` headers; `429` signals throttling, with a `Retry-After` header giving the wait before the next attempt. Other statuses carry one of the common error codes `EntityNotFound` (no such resource exists), `InsufficientPermissionsToManageGateway` (managing the target gateway is beyond the caller's permissions) or `UnsupportedGatewayType` (on-premises data gateways cannot use this operation).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways

Operation group listing confirms "Restart Gateway" as a distinct operation from Check Gateway Status, Check Gateway Member Status, Shutdown Gateway, Create Gateway, Delete Gateway, Get Gateway, Update Gateway, and List Gateways, each with its own summary line, confirming this operation's place among its siblings.
