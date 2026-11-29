---
plane: PowerBI
spotultra_id: "102"
operation_id: Datasets_GetDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "102"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh schedule for a specified DirectQuery or LiveConnection dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule"]["get"].description`)
Sample "days and times" (`paths["/v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule"]["patch"].description`) response returns `days`, `times`, and `localTimeZoneId` with no `frequency` set; sample "frequency" response returns `frequency: 15` with empty `days` and `times` arrays — the two representations are mutually exclusive ways the same schedule resource can be populated.

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-direct-query-refresh-schedule

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule`.
URI parameter: `datasetId` (path, required, string) — the dataset ID.
Response `DirectQueryRefreshSchedule`: `frequency` (integer — the interval in minutes between successive refreshes; supported values are 15, 30, 60, 120, and 180), `days` (array of days of week on which to execute the refresh), `times` (array of `hh:mm` times of day to execute the refresh), `localTimeZoneId` (string — the time zone ID to use).
No permissions section beyond the required scope is stated for this read operation, and no note about service principal callers appears on this page (unlike the in-group variant).
