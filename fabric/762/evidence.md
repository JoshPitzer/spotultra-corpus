---
plane: Fabric
spotultra_id: "762"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: data-factory/copy-job/get-execute-instance
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 762 — BackgroundJobs_GetExecuteJobInstance

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "762"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}"].get
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json

## Observed response

Fabric returned null for `failureReason` on a completed copy job. When a failure object is present, its fields still follow the error response schema.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the reply for a finished run held no row counts. For some failed runs, a `CDC` `Upsert` from a warehouse to a lakehouse table, it held only `Activity failed because an inner activity failed`; for others it held the inner error. The query for the activity runs of a pipeline run answered 200 with an empty list for two completed and two failed copy job runs, and with six entries for a pipeline run.
