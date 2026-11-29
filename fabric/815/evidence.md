---
plane: Fabric
spotultra_id: "815"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: data-factory/copy-job/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 815 — BackgroundJobs_RunOnDemandExecute

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "815"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json
