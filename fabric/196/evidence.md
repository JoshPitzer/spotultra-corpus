---
plane: Fabric
spotultra_id: "196"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-dbt-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 196 — BackgroundJobs_RunOnDemandExecute

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "196"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Run on-demand DataBuildToolJob execute job instance." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].summary`)

"DataBuildToolJob item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].description`)

"Permissions — The caller must have a *member* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].description`)

"Required Delegated Scopes — Item.Execute.All" (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].description`)

202 `Retry-After` header: "The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].responses["202"].description`)

URI parameters: `dataBuildToolJobId` (path, required, uuid) — "The DataBuildToolJob item ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances"]["post"].parameters[0].description`) No request body.

### https://learn.microsoft.com/en-us/rest/api/fabric/databuildtooljob/background-jobs/run-on-demand-execute

This page's URI is an exact match to id 196's path and is published under the `DataBuildToolJob` service.

Microsoft Entra identities: user, service principal and managed identity callers are all supported.

`202` means the job was accepted and is now running. Two headers come back: `Location` (string), the address of the job instance resource, and `Retry-After` (integer), a number of seconds. No status poll should go out before that many seconds have passed since the `202`.

A client that receives `429`, which signals that the service's rate limit has been exceeded, may send no further requests until as many seconds have elapsed as the `Retry-After` header in that response specifies.

Other statuses use these common error codes: `MissingMinimalPermissions` when the caller lacks the permissions needed to run a job instance, `InvalidJobType` when the requested job type is not valid, `TooManyRequestsForJobs` when the caller sends too many on-demand run requests, and `ItemNotFound` when no item has the requested ID.

Example: a sample request `POST .../dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances` returns `202` with a `Location` header pointing to `.../dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}` and a `Retry-After` header giving a number of seconds.

Note: the corpus's spec entry for this operation previously carried a different item type's content verbatim (summary, permissions, `Dataflow.Execute.All` scope, "No" service-principal/managed-identity support, an optional request body, and a `dataflowId` path parameter absent from this operation's own URL) — copied from the Dataflow-service form of the same generically-named `BackgroundJobs_RunOnDemandExecute` operation. That defect has been corrected in the spec; this file is grounded on the DataBuildToolJob-specific documentation above, which has always been this operation's true interface.

## Service behaviour

On 2026-12-27 a dbt job was started twice in a development tenant. The `202` of the first start carried a `Location` on the generic item route, `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}`, with the dbt job's ID as `itemId`, not on the dbt route of the documented example. The second start was not on the dbt route either. The generic route is read by fabric/368. The lifecycle accepts both routes: the documented one through fabric/674 and the observed one through fabric/368.
