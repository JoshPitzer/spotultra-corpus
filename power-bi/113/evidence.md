---
plane: PowerBI
spotultra_id: "113"
operation_id: Datasets_GetRefreshExecutionDetails
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 113 — Datasets_GetRefreshExecutionDetails

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "113"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Returns execution details of a refresh operation for the specified dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-refresh-execution-details

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}`.
URI parameters: `datasetId` (path, required, string, uuid) — the dataset ID; `refreshId` (path, required, string, uuid) — the refresh ID.
Responses: `200 OK` returning `DatasetRefreshDetail` — returned when the refresh operation has completed or failed; `202 Accepted` also returning `DatasetRefreshDetail` — returned when the refresh operation is still in progress.
`DatasetRefreshDetail` fields: `startTime`, `endTime` (may be empty if in progress), `type` (`DatasetRefreshDetailType`), `commitMode` (Transactional or PartialBatch), `status` (Unknown, Completed, Failed, Disabled), `extendedStatus` (Unknown, NotStarted, InProgress, Completed, TimedOut, Failed, Disabled, Cancelled), `currentRefreshType`, `numberOfAttempts`, `objects` (array of tables/partitions with their own status), `messages` (engine error/warning messages), `refreshAttempts`, `initiatedBy` (Scheduled, OnDemand, ViaApi, ViaXmlaEndpoint, ViaEnhancedApi, OnDemandTraining), `serviceExceptionJson`.
Example responses cover enhanced refreshes (completed, failed and in progress) and a completed on-demand refresh, each giving one `objects` entry per object in the refresh (e.g. per table/partition, with `table` and `partition` strings) with its own `status`, a per-object member that the contract's `objects` entries do not list.

## Cancelled enhanced refresh

Independent live verification on a separate disposable one-row import model found HTTP 200 execution details with `status: Cancelled`, `extendedStatus: Cancelled`, and an end time after cancelling the newly started job. The refreshed source status enum includes this observed terminal value. The producer and pending-read lifecycle classify `Cancelled` as a terminal failure, while retaining `Completed` as success and `Disabled` and `Unknown` as undecided.
