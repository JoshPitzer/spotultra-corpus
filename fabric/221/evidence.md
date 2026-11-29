---
plane: Fabric
spotultra_id: "221"
operation_id: BackgroundJobs_RunOnDemandApplyChanges
capability: dataflows/dataflow-jobs/run-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "221"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-jobs.json` (spec record)

This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances"]["post"].description`)
The URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances"]["post"].description`)
202 `Retry-After` header: "The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances"]["post"].responses["202"].description`)
429: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances"]["post"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/background-jobs/run-on-demand-apply-changes

Required delegated scope: Dataflow.Execute.All.
Supported identities: User is supported; service principal and managed identity are not supported.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances.
URI parameters: workspaceId (path, required, uuid) — the workspace ID; dataflowId (path, required, uuid) — the dataflow ID.
202 Accepted means the request was taken and the job is now running. Headers on the `202`: `Location` (the job instance URL) and `Retry-After` (integer seconds to hold off before the first status poll).
429 Too Many Requests, with a `Retry-After` header.
Other status codes return an ErrorResponse with common error codes: InsufficientPrivileges (the caller does not have sufficient permissions to run job instance), InvalidJobType (the requested job type is invalid), TooManyRequestsForJobs (the caller requests too many on-demand job requests), ItemNotFound (requested item ID not found).
