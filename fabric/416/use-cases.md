---
plane: Fabric
spotultra_id: "416"
operation_id: BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews
capability: fabric-jobs/background-jobs/run-lakehouse-refresh-mlv
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

## 1. New data just landed, refresh needed now

A data engineer's ingestion pipeline just finished loading new source files into a lakehouse. Rather than wait for the next scheduled materialized lake view run, they trigger this operation right after the load completes, so the lineage reflects the new data immediately. This is the direct fit because the operation exists specifically to start that refresh on demand.

## 2. Kicking off a refresh from an orchestration step

An automation is building a chain of steps: load data, then refresh derived views, then notify downstream consumers. The refresh step calls this operation to start the materialized lake view job and picks up the returned job instance URL to track completion before moving on. This operation is the right call because it is the entry point that starts the asynchronous refresh job.

## 3. Testing a materialized lake view change during development

A developer has just changed the transformation logic behind a materialized lake view in a lakehouse and wants to see the new output without waiting for the schedule. They call this operation to force an immediate refresh and inspect the result. Because the API triggers the refresh directly and asynchronously, it fits this need for a fast, on-demand test run.
