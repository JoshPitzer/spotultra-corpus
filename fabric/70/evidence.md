---
plane: Fabric
spotultra_id: "70"
operation_id: Gateways_DeleteGateway
capability: gateways/gateways/delete
method: DELETE
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 70 — Gateways_DeleteGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "70"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Delete gateway by ID. (`paths["/v1/gateways/{gatewayId}"]["delete"].summary`)
Permissions: The caller must have admin permission for the gateway. (`paths["/v1/gateways/{gatewayId}"]["delete"].description`)
Required Delegated Scopes: Gateway.ReadWrite.All (`paths["/v1/gateways/{gatewayId}"]["delete"].description`)
URI parameter: gatewayId, path, required, string (uuid), "The ID of the gateway." (`paths["/v1/gateways/{gatewayId}"]["delete"].parameters[0].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/gateways/{gatewayId}"]["delete"].responses["200"].description`); 429 Too Many Requests (ErrorResponse) — "The service rate limit was exceeded. The server returns a Retry-After header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/gateways/{gatewayId}"]["delete"].responses["429"].description`); Other Status Codes (ErrorResponse) — "Common error codes: EntityNotFound - The requested resource could not be found. InsufficientPermissionsToManageGateway - The caller has insufficient permissions to manage this gateway." (`paths["/v1/gateways/{gatewayId}"]["delete"].responses.default.description`)
ErrorResponse definition: errorCode (string), isRetriable (boolean, "When true, the request can be retried. Use the Retry-After response header to determine the delay, if available." (`definitions["common.ErrorResponse"].properties.isRetriable.description`)), message (string), moreDetails (ErrorResponseDetails[]), relatedResource (ErrorRelatedResource), requestId (string, uuid).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/delete-gateway

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: DELETE https://api.fabric.microsoft.com/v1/gateways/{gatewayId}
Example: `DELETE https://api.fabric.microsoft.com/v1/gateways/{gatewayId}` with no body returns status code 200 with no response body.
