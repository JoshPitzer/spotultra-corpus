---
plane: Fabric
spotultra_id: "894"
operation_id: BackgroundJobs_CreateCustomLivePoolSchedule
capability: spark/environment/create-custom-live-pool-schedule
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "894"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/environment/swagger.json

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, a daily schedule was created with `enabled` false, `localTimeZoneId` `Tokyo Standard Time`, and a start and an end written as `YYYY-MM-DDTHH:mm:ss`. The answer was 201. The reply, and a read of the schedule, gave the same time zone and the same clock times in the same form, without `Z` or an offset. `createdDateTime` also had no `Z` or offset, and had seven digits of fractional seconds.
