---
plane: Fabric
spotultra_id: "884"
operation_id: BackgroundJobs_UpdateCustomLivePoolSchedule
capability: spark/environment/update-custom-live-pool-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "884"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}"].patch
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/environment/swagger.json

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, a schedule that was off was updated with a start one hour later, written as `YYYY-MM-DDTHH:mm:ss`, in `localTimeZoneId` `Tokyo Standard Time`. The answer was 200. The reply, and a read of the schedule, gave the new clock time in the same form, without `Z` or an offset, and the time zone unchanged.
