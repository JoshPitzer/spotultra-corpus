---
plane: Fabric
spotultra_id: "327"
operation_id: BackgroundJobs_RunOnDemandRefreshGraph
capability: fabric-jobs/background-jobs/run-graph-refresh
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

## Operation

POST `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an on-demand refresh of a Fabric GraphModel item: it triggers the RefreshGraph job for the graph model identified by `graphModelId`, in the workspace identified by `workspaceId`. It creates a new background job instance rather than returning any existing graph data.

The GraphModel item type, and this API, are currently in Preview.

The request takes no body — a caller only supplies the workspace ID and the graph model ID in the path, and the service starts the refresh job.

## What it returns or changes

On success the service either completes the request synchronously (`200 OK`, "Request completed successfully") or accepts it and runs the job in the background (`202 Accepted`, "Request accepted, job execution is in progress"). A `202` response carries a `Location` header pointing to the URL of the new job instance resource, and a `Retry-After` header stating how many seconds to wait before the first status poll. The operation changes tenant state: it creates and runs a new RefreshGraph job instance against the specified GraphModel item; it takes no optional parameters to alter that behavior.

## Who can call it and at what scope

Effects are scoped to the single GraphModel item and workspace named in the path — a caller only refreshes the graph model they identify, not every graph model in the tenant. The required delegated scope is `Item.Execute.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The GraphModel item and this API are in Preview and not recommended for production use. The service enforces a rate limit and returns `429 Too Many Requests` with a `Retry-After` header when exceeded; the documented error `TooManyRequestsForJobs` covers a caller making too many on-demand job requests. `InvalidJobType` and `ItemNotFound` are also documented error conditions.
