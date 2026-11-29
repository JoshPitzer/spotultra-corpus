---
plane: Fabric
spotultra_id: "92"
operation_id: LongRunningOperations_GetOperationResult
capability: operations/operation/get-result
method: GET
path: /v1/operations/{operationId}/result
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 92 — LongRunningOperations_GetOperationResult

## Spec source

`tools/sources/authoring/operations/actions/operation.json` — the operation located by `"x-spotultra-spotultra-id": "92"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/operations/actions/operation.json` (spec record)

Permissions: same as the permissions required for the API that initiated the operation. (`paths["/v1/operations/{operationId}/result"]["get"].description`)
Required Delegated Scope: same as the scopes required for the API that initiated the operation. (`paths["/v1/operations/{operationId}/result"]["get"].description`)
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/operations/{operationId}/result"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/long-running-operations/get-operation-result

Returns the result of the long running operation. You get the operationId from x-ms-operation-id header return by the API that initiated the operation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/operations/{operationId}/result`, with required path parameter `operationId` (string, uuid).
200 response: media types `application/json` and `application/octet-stream`; the schema type is `file`, i.e. the raw result payload produced by the operation that was polled, not a fixed structured object.
The 200 response body has no fixed members in the contract (its root is typed as binary): for an item-creation operation it is the created item, and in general the shape of the returned content matches whatever the original long-running operation produces.
Default/other error codes: `UnknownError` — an error occurred.
