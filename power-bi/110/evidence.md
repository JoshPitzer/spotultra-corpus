---
plane: PowerBI
spotultra_id: "110"
operation_id: Datasets_GetRefreshHistory
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 110 — Datasets_GetRefreshHistory

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "110"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh history for the specified dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes"]["get"].description`)
Limitations: OneDrive refresh history isn't returned. There are always between 20–60 available refresh history entries for each dataset, depending on the number of refreshes in the last 3 days. The most recent 60 are kept if they are all less than 3 days old. Entries more than 3 days old are deleted when there are more than 20 entries. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes"]["get"].description`)
`$top`: "The requested number of entries in the refresh history. If not provided, the default is the last available 60 entries." (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes"]["get"].parameters[1].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-history

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshes`, optionally with `?$top={$top}`.
URI parameters: `datasetId` is a required string in the path that identifies the dataset. `$top`: optional integer, minimum 1, with the default quoted from the spec above.
Response `Refreshes` (OData wrapper): `@odata.context`, `value` (array of `Refresh`).
`Refresh` fields: `refreshType` (Scheduled, OnDemand, ViaApi, ViaXmlaEndpoint, ViaEnhancedApi, OnDemandTraining), `startTime`, `endTime` (UTC; endTime may be empty if in progress), `serviceExceptionJson` (error code JSON, empty if none), `status` (Unknown, Completed, Failed, Disabled), `requestId`, `refreshAttempts` (array of `RefreshAttempt`, each with `attemptId`, `startTime`, `endTime`, `executionMetrics`, `serviceExceptionJson`, `type` — Data or Query).
No `Permissions` section is stated on this My-Workspace page (unlike the in-group variant, which notes it can be called by a service principal profile and that the caller must have Write permissions on the dataset).

## Live response fields

Live refresh history responses included a numeric `id` on each observed entry in both workspace variants. The authoring copy and contract include it as an optional integer. This history identifier is distinct from the string `requestId` returned for an individual request.
