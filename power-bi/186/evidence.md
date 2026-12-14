---
plane: PowerBI
spotultra_id: "186"
operation_id: Datasets_GetRefreshExecutionDetailsInGroup
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "186"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns execution details of a refresh operation for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-execution-details-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string, uuid) — the dataset ID; `refreshId` (path, required, string, uuid) — the refresh ID.
Responses: `200 OK` returning `DatasetRefreshDetail` — returned when the refresh operation has completed or failed; `202 Accepted` also returning `DatasetRefreshDetail` — returned when the refresh operation is still in progress.
`DatasetRefreshDetail` fields: `startTime`, `endTime`, `type`, `commitMode` (Transactional or PartialBatch), `status` (Unknown, Completed, Failed, Disabled), `extendedStatus` (Unknown, NotStarted, InProgress, Completed, TimedOut, Failed, Disabled, Cancelled), `currentRefreshType`, `numberOfAttempts`, `objects`, `messages`, `refreshAttempts`, `initiatedBy` (Scheduled, OnDemand, ViaApi, ViaXmlaEndpoint, ViaEnhancedApi, OnDemandTraining), `serviceExceptionJson` — the same shape as the My-Workspace variant.

## Cancelled enhanced refresh

Independent live verification on a separate disposable one-row import model found HTTP 200 execution details with `status: Cancelled`, `extendedStatus: Cancelled`, and an end time after cancelling the newly started job. The refreshed source status enum includes this observed terminal value. The producer and pending-read lifecycle classify `Cancelled` as a terminal failure, while retaining `Completed` as success and `Disabled` and `Unknown` as undecided.
