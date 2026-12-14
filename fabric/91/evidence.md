---
plane: Fabric
spotultra_id: "91"
operation_id: LongRunningOperations_GetOperationState
capability: operations/operation/get-state
method: GET
path: /v1/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 91 — LongRunningOperations_GetOperationState

## Spec source

`tools/sources/authoring/operations/actions/operation.json` — the operation located by `"x-spotultra-spotultra-id": "91"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/operations/actions/operation.json` (spec record)

Once the operation status is 'Succeeded' use the Get Operation Result API to retrieve the result. (`paths["/v1/operations/{operationId}"]["get"].description`)
Permissions: same as the permissions required for the API that initiated the operation. (`paths["/v1/operations/{operationId}"]["get"].description`)
Required Delegated Scope: same as the scopes required for the API that initiated the operation. (`paths["/v1/operations/{operationId}"]["get"].description`)
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/operations/{operationId}"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/long-running-operations/get-operation-state

Returns the current state of the long running operation. You get the operationId from x-ms-operation-id header return by the API that initiated the operation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/operations/{operationId}`, with required path parameter `operationId` (string, uuid).
200 response headers: `Location` (URL for polling the operation status or retrieving the result once Succeeded), `Retry-After` (seconds to wait before retrying), `x-ms-operation-id` (the operation ID).
200 response schema is `OperationState`, with fields `status` (enum: Undefined, NotStarted, Running, Succeeded, Failed — additional statuses may be added over time), `createdTimeUtc`, `lastUpdatedTimeUtc`, `percentComplete` (integer 0–100), and `error` (an `ErrorResponse`, present when the operation failed).
While the operation is running, the 200 response carries `status` (string) and `createdTimeUtc` and `lastUpdatedTimeUtc` (date-time strings), all always present, plus the optional `percentComplete` integer (0–100).
Once the operation has succeeded, the 200 response carries the same members with `status` set to `Succeeded`, and a `Location` header pointing at the `/v1/operations/{operationId}/result` endpoint.
Default/other error codes: `UnknownError` — an error occurred.

## Service behaviour

Microsoft's spec (`platform/definitions/platform.json`, `OperationState`) does not mark `error` as nullable. On 2026-11-27 (UTC), in a development tenant, Fabric answered a poll of a report creation that had finished with 200, `status` `Succeeded`, `percentComplete` `100` and `error` `null`, so the spec copy marks `error` `nullable` and the 200 variant lists it in `nullable_containers`. Without that the contract refused the answer as `response_contract_violation`. Polls of report creations that failed carried an `error` object with `errorCode` (`UnknownError`, `Workload_FailedToParseFile`), `message` and `isRetriable` `false`, and `percentComplete` `null`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/operations/{operationId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+error.parameters]`

## Progress nullability

Retained registered status reads in both Running and Failed states contain a present null percentComplete. The source marks that response member nullable while preserving its integer type and zero-to-100 numeric bounds. These null values already project in the installed runtime; this annotation corrects response metadata and does not change operation lifecycle outcomes or explain a service timeout.
