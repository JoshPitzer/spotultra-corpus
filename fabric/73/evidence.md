---
plane: Fabric
spotultra_id: "73"
operation_id: Gateways_CheckGatewayStatus
capability: gateways/gateways/check-status
method: POST
path: /v1/gateways/{gatewayId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 73 — Gateways_CheckGatewayStatus

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "73"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Permissions: The caller must have permission for the gateway. (`paths["/v1/gateways/{gatewayId}/checkStatus"]["post"].description`)
Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All. (`paths["/v1/gateways/{gatewayId}/checkStatus"]["post"].description`)
Responses: 200 OK returns GatewayStatusResponse ("Request completed successfully" (`paths["/v1/gateways/{gatewayId}/checkStatus"]["post"].responses["200"].description`)); 202 Accepted ("Request accepted, status check is in progress" (`paths["/v1/gateways/{gatewayId}/checkStatus"]["post"].responses["202"].description`)) with headers Location, x-ms-operation-id, Retry-After; 429 Too Many Requests returns ErrorResponse with a Retry-After header; Other Status Codes return ErrorResponse with common error codes EntityNotFound and InsufficientPermissionsToManageGateway.
GatewayStatus enumeration: Online — "The gateway is online and available for use." (`definitions["gateways.GatewayStatus"]["x-ms-enum"].values[0].description`); Offline — "The gateway is offline. Please check errorDetails property for more information." (`definitions["gateways.GatewayStatus"]["x-ms-enum"].values[1].description`) Additional statuses may be added over time.
GatewayUpgradeState enumeration: UpToDate — "The gateway is up to date." (`definitions["gateways.GatewayUpgradeState"]["x-ms-enum"].values[0].description`); NewVersionAvailable — "A new gateway version is available." (`definitions["gateways.GatewayUpgradeState"]["x-ms-enum"].values[1].description`); UpgradeRequired — "The gateway requires an upgrade." (`definitions["gateways.GatewayUpgradeState"]["x-ms-enum"].values[2].description`); Unknown — "The gateway upgrade state is unknown." (`definitions["gateways.GatewayUpgradeState"]["x-ms-enum"].values[3].description`) Additional upgrade states may be added over time.
GatewayStatusResponse fields: status (GatewayStatus), gatewayVersion (string), gatewayUpgradeState (GatewayUpgradeState), errorDetails (ErrorResponseDetails[]) — "The error details when the gateway is offline or when one or many members of gateway clusters encounters an error." (`definitions["gateways.GatewayStatusResponse"].properties.errorDetails.description`)
Check Gateway Status summary: "Checks the status of the specified gateway." (`paths["/v1/gateways/{gatewayId}/checkStatus"]["post"].summary`)
Create Gateway summary: "Creates a gateway." (`paths["/v1/gateways"]["post"].summary`)
Delete Gateway summary: "Delete gateway by ID." (`paths["/v1/gateways/{gatewayId}"]["delete"].summary`)
Get Gateway summary: "Get gateway by ID." (`paths["/v1/gateways/{gatewayId}"]["get"].summary`)
List Gateways summary: "Returns a list of all gateways the user has permission for, including on-premises, on-premises (personal mode), and virtual network gateways." (`paths["/v1/gateways"]["get"].summary`)
Restart Gateway summary: "Restarts the specified gateway." (`paths["/v1/gateways/{gatewayId}/restart"]["post"].summary`)
Shutdown Gateway summary: "Shuts down the specified gateway." (`paths["/v1/gateways/{gatewayId}/shutdown"]["post"].summary`)
Update Gateway summary: "Updates gateway by ID." (`paths["/v1/gateways/{gatewayId}"]["patch"].summary`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/check-gateway-status

Checks the status of the specified gateway. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/gateways/{gatewayId}/checkStatus
URI Parameters: gatewayId (path, required, string uuid) — The ID of the gateway.
Example (on-premises data gateway with a member in error): the sample 200 response carries the always-present `status` (string), the optional `gatewayVersion` and `gatewayUpgradeState` (strings), and an `errorDetails` array whose entries always carry `errorCode` and `message` (strings) with an optional `relatedResource` (`resourceId`, `resourceType`), showing that a member's error is reported in `errorDetails` next to the overall `status`.
Example (virtual network gateway): the sample 200 response has the same shape, `status` with the optional `gatewayVersion`, `gatewayUpgradeState` and `errorDetails`; the sample 202 Accepted response carries the long running operation headers `Location`, `x-ms-operation-id` and `Retry-After`.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways

Operations list for the Gateways group, confirming the sibling operations: Add Gateway Role Assignment, which gives a gateway a new role assignment; Check Gateway Member Status, which reports the status of one member of a gateway; Check Gateway Status; Create Gateway; Delete Gateway; Get Gateway; List Gateways; Restart Gateway; Shutdown Gateway; and Update Gateway.

## Effect — non-mutating POST

This operation checks the status of a gateway and returns that status. It reports on state the
service already holds, and no request member it accepts changes stored state. Its POST verb, and
any long-running-operation lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/gateways/{gatewayId}/checkStatus"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[errorDetails].items.members[+parameters]`
