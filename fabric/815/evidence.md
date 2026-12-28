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

## Reconciliation and result interpretation

The actual Location that caused the reported tracking stop is unavailable. The maintained guidance requires reconciliation and does not change the target route or infer a runtime defect from missing header evidence.

## Documented reconciliation candidates

The current Microsoft run-execute reference describes a generic item-job Location in its accepted-response example: https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/background-jobs/run-on-demand-execute . That route is represented by fabric/368. The success lifecycle accepts that candidate as well as the existing typed CopyJob read762. Each candidate retains workspace/item bindings and status-based completion. This documented alternative does not establish the unavailable Location of the earlier failed tracking case.

## Operation note

The facts of the note are recorded in the evidence card of Fabric 762.
