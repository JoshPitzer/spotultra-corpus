---
plane: Fabric
spotultra_id: "763"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/copy-job/list-execute-schedules
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 763 — BackgroundJobs_ListExecuteSchedules

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "763"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules"].get
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json
