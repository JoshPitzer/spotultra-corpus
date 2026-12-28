---
plane: Fabric
spotultra_id: "367"
operation_id: JobScheduler_ListItemJobInstances
capability: fabric-jobs/item-jobs/list-instances
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 367 — JobScheduler_ListItemJobInstances

## Spec source

`tools/sources/authoring/fabric-jobs/actions/item-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "367"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/item-jobs.json` (spec record)

Returns a list of job instances for the specified item. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances"]["get"].summary`)
Required Delegated Scopes: for item APIs, use these scope types — Generic scope: Item.ReadWrite.All or Item.Read.All; Specific scope: *itemType*.ReadWrite.All or *itemType*.Read.All (for example: Notebook.ReadWrite.All). (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances"]["get"].description`)
URI parameters: `itemId` (path, uuid, required), `workspaceId` (path, uuid, required), `continuationToken` (query, string, optional — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances"]["get"].parameters[2].description`)).
`ItemJobInstance` fields: `id`, `itemId`, `jobType`, `invokeType` (`Scheduled` or `Manual`), `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, `Deduped` — "A job instance of the same job type is already running and this job instance is skipped" (`definitions["platform.ItemJobInstance"].properties.status["x-ms-enum"].values[5].description`)), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, `failureReason`.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/list-item-job-instances

Limitations: most items have a limit of 100 recently completed entities, and there is no limit for active entities.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances`, optionally with `?continuationToken={continuationToken}`.
Responses: 200 OK returns `ItemJobInstances`; 429 Too Many Requests returns `ErrorResponse` with a `Retry-After` header; other status codes use common error codes `InsufficientPrivileges` — the caller does not have sufficient permissions to access the item; `ItemNotFound` — requested item id not found.
`ItemJobInstances` fields: `value` (array of `ItemJobInstance`), `continuationToken`, `continuationUri`.
The 200 response's `value` array holds `ItemJobInstance` entries with `id` and `itemId` (uuid strings), `jobType` (string), `invokeType` and `status` (enum strings) and further members, and when more results remain the response also returns the string members `continuationToken` and `continuationUri`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/jobs/instances"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[failureReason.moreDetails].items.members[+parameters]`
- `response.variants[200].members[value].items.members[+failureReason.parameters]`

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, four failed runs of one dataflow were listed with the same `failureReason.requestId`. For another dataflow the ID differed at each read of the same runs. `rootActivityId` differed for each run and stayed the same.

On 2026-12-28 (UTC), in a development tenant, a pipeline was started twice by another one with `ExecutePipeline`, and neither run was in the list.

## Operation note

What the note says about the run of the other pipeline is recorded in the evidence card of Fabric 928. What the note says about the driver log is recorded in the evidence cards of Fabric 929, 930 and 931.
