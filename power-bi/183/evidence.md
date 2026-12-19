---
plane: PowerBI
spotultra_id: "183"
operation_id: Datasets_GetRefreshHistoryInGroup
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 183 — Datasets_GetRefreshHistoryInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "183"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns the refresh history for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["get"].description`)
Limitations: OneDrive refresh history isn't returned. Caller must have Write permissions on the dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["get"].description`)
This page's Limitations section explicitly adds "Caller must have Write permissions on the dataset" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["get"].description`) — a requirement not stated on the My-Workspace `Datasets_GetRefreshHistory` page.
`$top`: "The requested number of entries in the refresh history. If not provided, the default is the last available 60 entries." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-history-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes`, optionally with `?$top={$top}`.
URI parameters: `groupId` (required path string, uuid) identifies the workspace and `datasetId` (required path string) the dataset. `$top`: optional integer, minimum 1, with the default quoted from the spec above.
Response `Refreshes` (OData wrapper): `@odata.context`, `value` (array of `Refresh`, with the same `refreshType`, `startTime`, `endTime`, `serviceExceptionJson`, `status`, `requestId`, `refreshAttempts` fields as the My-Workspace variant).

## Live response fields

Live refresh history responses included a numeric `id` on each observed entry in both workspace variants. The authoring copy and contract include it as an optional integer. This history identifier is distinct from the string `requestId` returned for an individual request.
