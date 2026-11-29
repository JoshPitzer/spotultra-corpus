---
plane: Fabric
spotultra_id: "416"
operation_id: BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews
capability: fabric-jobs/background-jobs/run-lakehouse-refresh-mlv
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "416"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Run on-demand Refresh MaterializedLakeViews job instance." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances"]["post"].description`)
"The URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].description`)
Required Delegated Scopes: "Lakehouse.Execute.All or Item.Execute.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].description`)
URI parameters: `lakehouseId` (path, required, string uuid) — "The lakehouse ID." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].parameters[0].description`)
Response 202 Accepted: "Request accepted, job execution is in progress." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses["202"].description`) Headers: `Location` (string) — "The URL to the job instance resource." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses["202"].description`); `Retry-After` (integer) — "The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses["202"].description`)
Response 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses["429"].description`)
Other status codes — common error codes: "MissingMinimalPermissions - The caller does not have sufficient permissions to run job instance." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses.default.description`), "InvalidJobType - The requested job type is invalid." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses.default.description`), "TooManyRequestsForJobs - The caller is making too many run on-demand job requests." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses.default.description`), "ItemNotFound - Requested item id not found." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/background-jobs/run-on-demand-refresh-materialized-lake-views

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances`
On success the response is status code 202 with no body, carrying a `Location` header with the job instance URL (path template `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}`, where `itemId` is the lakehouse) and a `Retry-After` header giving the seconds to wait before polling it.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
