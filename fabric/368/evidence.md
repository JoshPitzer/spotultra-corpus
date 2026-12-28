---
plane: Fabric
spotultra_id: "368"
operation_id: JobScheduler_GetItemJobInstance
capability: fabric-jobs/item-jobs/get-instance
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 368 — JobScheduler_GetItemJobInstance

## Spec source

`tools/sources/authoring/fabric-jobs/actions/item-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "368"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/item-jobs.json` (spec record)

Get one item's job instance. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}"]["get"].summary`)
Required Delegated Scopes: for item APIs, use these scope types — Generic scope: Item.ReadWrite.All or Item.Read.All; Specific scope: *itemType*.ReadWrite.All or *itemType*.Read.All (for example: Notebook.ReadWrite.All). (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}"]["get"].description`)
Responses: 200 OK returns `ItemJobInstance`, with header `Retry-After` (integer) — "The number of seconds to wait before checking the status of the job instance." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}"]["get"].responses["200"].description`); 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `InsufficientPrivileges` — the caller does not have sufficient permissions to access the item; `ItemNotFound` — requested item id not found.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/get-item-job-instance

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}`.
URI parameters: `itemId` (path, uuid, required), `jobInstanceId` (path, uuid, required), `workspaceId` (path, uuid, required).
`ItemJobInstance` fields: `id`, `itemId`, `jobType`, `invokeType` (`Scheduled` or `Manual`), `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, `Deduped`), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, `failureReason`.
The 200 response is a single `ItemJobInstance` object, none of whose members the contract marks as always present: `id`, `itemId` and `rootActivityId` (uuid strings), `jobType`, `startTimeUtc` and `endTimeUtc` (strings), `invokeType` and `status` (enum strings), and `failureReason` (a nullable error object whose members are `errorCode`, `message`, `isRetriable`, `moreDetails`, `parameters`, `relatedResource.resourceId`, `relatedResource.resourceType` and the uuid string `requestId`).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[failureReason.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+failureReason.parameters]`

## Operation note

What the note says about a pipeline is recorded in the evidence card of Fabric 928, and what it says about a notebook in that of Fabric 514. The contract of this operation has no exit value. What the note says about the driver log is recorded in the evidence cards of Fabric 929, 930 and 931.

On 2026-12-28 (UTC), in a development tenant, a failed run of a dataflow showed one `failureReason.requestId` when it ended and another when it was read again, and in that second reading three runs showed the same one. The job instance ID and `rootActivityId` stayed the same. The evidence card of Fabric 367 has the same result from other runs.
