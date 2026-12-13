---
plane: Fabric
spotultra_id: "327"
operation_id: BackgroundJobs_RunOnDemandRefreshGraph
capability: fabric-jobs/background-jobs/run-graph-refresh
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "327"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Run on-demand RefreshGraph job model." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].summary`)
"GraphModel item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].description`)
Required Delegated Scopes: Item.Execute.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].description`)
URI parameters: `graphModelId` (path, required, uuid) — "The GraphModel item ID." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].parameters[0].description`)
Responses: `202 Accepted` — "Request accepted, job execution is in progress." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses["202"].description`) with `Location` header ("The URL to the job instance resource." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses["202"].description`)) and `Retry-After` header ("The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses["202"].description`)); `429 Too Many Requests` — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses["429"].description`); other status codes carry an `ErrorResponse` with common error codes "MissingMinimalPermisisons - The caller does not have sufficient permissions to run job instance." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses.default.description`), "InvalidJobType - The requested job type is invalid." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses.default.description`), "TooManyRequestsForJobs - The caller is making to many run on-demand job requests." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses.default.description`), "ItemNotFound - Requested item id not found." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/background-jobs/run-on-demand-refresh-graph

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances`.
Sample request takes no request body: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances`.
The 202 response carries a `Location` header holding the job instance URL `https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{graphModelId}/jobs/instances/{jobInstanceId}` and a `Retry-After` header.

## Upstream change

The spec copy was brought to `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[-200]`
