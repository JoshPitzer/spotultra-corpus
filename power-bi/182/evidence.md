---
plane: PowerBI
spotultra_id: "182"
operation_id: Datasets_UpdateRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "182"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Updates the refresh schedule for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["patch"].summary`)
A request that disables the refresh schedule should contain no other changes. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
At least one day must be specified. If no times are specified, then Power BI will use a default single time per day. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["patch"].description`)
Limitations: the limit on the number of time slots per day depends on whether a Premium or Shared capacity is used. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-refresh-schedule-in-group

Permissions: the user must be the dataset owner; this API call can also be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Request body: `value` (required, `RefreshSchedule`) — an object containing the details of a refresh schedule (`days`, `times`, `enabled`, `localTimeZoneId`, `notifyOption`).
Response: 200 OK, no response body.

## Service behaviour

Not tested through this operation. On 2026-12-25 (UTC), in a development tenant, `power-bi/109` was, which makes the same change without the workspace in the path. There, on a schedule that was off, new days and times without `enabled` were accepted, but a read afterwards showed the old times and the schedule still off. With `enabled` true in the same request the read showed the new time.
