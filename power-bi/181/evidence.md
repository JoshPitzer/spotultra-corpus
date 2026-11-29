---
plane: PowerBI
spotultra_id: "181"
operation_id: Datasets_GetRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 181 — Datasets_GetRefreshScheduleInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "181"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh schedule for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule"]["get"].description`)
Response `RefreshSchedule` (described as "A Power BI refresh schedule for imported model" (`definitions["RefreshSchedule"].description`)): `days`, `times`, `enabled`, `localTimeZoneId`, `notifyOption` (`NoNotification` or `MailOnFailure`; service principals only support `NoNotification`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-schedule-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
