---
plane: PowerBI
spotultra_id: "108"
operation_id: Datasets_GetRefreshSchedule
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 108 — Datasets_GetRefreshSchedule

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "108"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh schedule for the specified dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshSchedule"]["get"].description`)
Response `RefreshSchedule` (described as "A Power BI refresh schedule for imported model" (`definitions["RefreshSchedule"].description`)): `days` (array of days of week to execute the refresh), `times` (array of `hh:mm` times of day), `enabled` (boolean — whether the refresh is enabled), `localTimeZoneId` (string — the time zone ID), `notifyOption` (`ScheduleNotifyOption`: `NoNotification` or `MailOnFailure`; service principals only support `NoNotification`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-schedule

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshSchedule`.
URI parameter: `datasetId` (path, required, string) — the dataset ID.
No `Permissions` or `Limitations` section is stated on this read page (unlike the group-scoped variant, which notes it can be called by a service principal profile, and unlike the corresponding write operation, which requires the caller to be the dataset owner).
