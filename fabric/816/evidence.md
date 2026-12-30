---
plane: Fabric
spotultra_id: "816"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/copy-job/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 816 — BackgroundJobs_ScheduleExecute

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "816"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/copyJob/swagger.json

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, `America/New_York` and `Etc/UTC` as the time zone were refused with 400 `InvalidConfiguration`, as `Europe/Zurich` was before, and the message did not name the member. The same request with `Eastern Standard Time` was accepted.

On 2026-12-28 (UTC), in a development tenant, two schedules started at the clock time sent, read in their `localTimeZoneId`, one east and one west of UTC. The `Z` that was sent had no effect.
