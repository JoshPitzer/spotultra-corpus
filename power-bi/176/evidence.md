---
plane: PowerBI
spotultra_id: "176"
operation_id: Datasets_UpdateDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "176"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Updates the refresh schedule for a specified DirectQuery or LiveConnection dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule"]["patch"].summary`)
A request should contain either a set of days and times or a valid frequency, but not both. If you choose a set of days without specifying any times, then Power BI will use a default single time per day. Setting the frequency will automatically overwrite the days and times setting. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-direct-query-refresh-schedule-in-group

Permissions: the user must be the dataset owner; this API call can also be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Request body: `value` (required, `DirectQueryRefreshSchedule`) — an object containing the details of a refresh schedule (`frequency`, `days`, `times`, `localTimeZoneId`).
Response: 200 OK, no response body.
