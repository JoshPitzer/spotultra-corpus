---
plane: PowerBI
spotultra_id: "175"
operation_id: Datasets_GetDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "175"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh schedule for a specified DirectQuery or LiveConnection dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-direct-query-refresh-schedule-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Response `DirectQueryRefreshSchedule`: `frequency` (integer — interval in minutes; 15, 30, 60, 120, or 180), `days` (array of days of week), `times` (array of `hh:mm` times), `localTimeZoneId` (string).
Sample requests address the dataset through a `groups/{groupId}/datasets/{datasetId}` path, distinct from the My-Workspace variant's path with no `groups` segment.
