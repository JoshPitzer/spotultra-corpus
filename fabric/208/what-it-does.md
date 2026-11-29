---
plane: Fabric
spotultra_id: "208"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/pipeline-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 208 — BackgroundJobs_ListExecuteSchedules

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full list of execute schedules configured on one data pipeline within one workspace. An execute schedule is the recurring trigger — cron, daily, weekly, or monthly — that runs the pipeline automatically without a person starting it by hand.

The caller identifies the pipeline by workspace ID and data pipeline ID, and the response comes back as a collection of schedule objects rather than a single item. The operation supports pagination, so a pipeline with many schedules is returned across multiple pages rather than one unbounded payload.

This is a read-only lookup: it inspects existing schedules and changes nothing about the pipeline or its automation.

## What it returns or changes

Each schedule in the returned list includes its schedule ID, whether it's currently enabled, when it was created, its recurrence configuration (the cron interval, or the daily/weekly/monthly times and days), and the owner — the identity that created or last modified the schedule.

The optional `continuationToken` query parameter requests the next page of results when the pipeline has more schedules than fit in one response; the response echoes a `continuationToken` and `continuationUri` when further pages remain.

## Who can call it and at what scope

Results are scoped to the single data pipeline and workspace named in the request — not tenant-wide. The caller needs one of the delegated scopes DataPipeline.Read.All, DataPipeline.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both interactive users and service principals or managed identities can call this operation.

## Limitations

The service enforces a rate limit; when exceeded, it returns 429 Too Many Requests with a `Retry-After` header stating how long to wait. Results are paginated via `continuationToken`/`continuationUri` rather than returned in a single unbounded page.
