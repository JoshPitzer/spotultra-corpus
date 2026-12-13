---
plane: Fabric
spotultra_id: "761"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: data-factory/copy-job/list-execute-instances
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 761 — BackgroundJobs_ListExecuteJobInstances

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "761"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances"].get
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json

## Observed response

Fabric returned null for `value[].failureReason` on a completed copy job. When a failure object is present, its fields still follow the error response schema.
