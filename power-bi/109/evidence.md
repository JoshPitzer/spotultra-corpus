---
plane: PowerBI
spotultra_id: "109"
operation_id: Datasets_UpdateRefreshSchedule
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 109 — Datasets_UpdateRefreshSchedule

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "109"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Updates the refresh schedule for the specified dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].summary`)
A request that disables the refresh schedule should contain no other changes. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
At least one day must be specified. If no times are specified, then Power BI will use a default single time per day. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
Permissions: the user must be the dataset owner. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
Limitations: the limit on the number of time slots per day depends on whether a Premium or Shared capacity is used. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-refresh-schedule

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshSchedule`.
URI parameter: `datasetId` (path, required, string) — the dataset ID.
Request body: `value` (required, `RefreshSchedule`) — an object containing the details of a refresh schedule (`days`, `times`, `enabled`, `localTimeZoneId`, `notifyOption`).
Response: 200 OK, no response body.
Sample requests send a partial `value` object (the required wrapper, whose members are all optional): changing `days` and `times`, changing `notifyOption` alone, disabling the schedule through the boolean `enabled`, and updating only `times`.

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, a request that set `enabled` to false together with days, times and a time zone was refused with 400 `InvalidRequest`: "Refresh schedule disable should not modify other settings". The time 09:15 was refused with "Refresh schedule time must be full or half hour (HH:00 or HH:30)", and 09:30 was accepted.

On a schedule that was off, new days and times without `enabled` were accepted, but a read afterwards showed the old times and the schedule still off. With `enabled` true in the same request the read showed the new time.
