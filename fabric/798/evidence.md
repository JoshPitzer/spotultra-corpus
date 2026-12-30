---
plane: Fabric
spotultra_id: "798"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/copy-job/update-execute-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "798"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}"].patch
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json

## Service behaviour

The rule for the time zone rests on the test recorded for Fabric 816. It was not tested on this operation.
