---
plane: Fabric
spotultra_id: "416"
operation_id: BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews
capability: fabric-jobs/background-jobs/run-lakehouse-refresh-mlv
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation starts an on-demand refresh of the materialized lake views defined on a Fabric lakehouse. Calling it kicks off a background Spark job that recomputes the lineage of materialized lake views in the specified lakehouse, immediately rather than waiting for a scheduled run.

The request identifies the lakehouse by its workspace ID and lakehouse ID and takes no request body. Because the job runs asynchronously, the operation only starts the run — it does not wait for the refresh to finish before responding.

The request path changed from a query-parameter form to a path segment that names the job type (`refreshMaterializedLakeViews`); the older query-parameter form is still accepted for backward compatibility.

## What it returns or changes

On success the operation returns a 202 Accepted with no response body, meaning the refresh job has been queued and is in progress. Two response headers matter: `Location`, which is the URL of the newly created job instance resource, and `Retry-After`, the number of seconds to wait before the first status poll of that job instance. The operation takes no optional parameters beyond the path identifiers, so there is no way to scope or customize which materialized lake views are refreshed in a single call — it refreshes the lakehouse's materialized lake view lineage as a whole.

## Who can call it and at what scope

The effect is scoped to the single lakehouse identified in the path — it starts a job against that lakehouse's materialized lake views only, not tenant-wide. The caller needs the `Lakehouse.Execute.All` or `Item.Execute.All` delegated scope. Both user identities and service principal / managed identity identities are supported for this call.

## Limitations

No rate-limit numbers are stated beyond the general 429 response with a `Retry-After` header. No pagination applies, since this is a single job-trigger call with no listable result set.
