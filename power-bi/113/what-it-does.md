---
plane: PowerBI
spotultra_id: "113"
operation_id: Datasets_GetRefreshExecutionDetails
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 113 — Datasets_GetRefreshExecutionDetails

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns detailed diagnostics for one specific, already-identified refresh operation on a dataset in the caller's own "My Workspace" — the refresh named by `refreshId` in the path, not a list of refreshes and not the dataset's recurring schedule.

The dataset it targets is one in the caller's own "My Workspace" rather than a group workspace, because the request path addresses the dataset directly with no `groups/{groupId}` segment.

The level of detail goes beyond a basic history entry: it breaks the refresh down by the individual objects (tables and partitions) that were processed, each with its own status, and includes any engine error or warning messages produced during the run, along with the specific mechanism that started the refresh (schedule, on-demand, API, XMLA endpoint, enhanced API, or automatic aggregations training).

## What it returns or changes

The response is a `DatasetRefreshDetail` object with `startTime`, `endTime` (empty if still running), `type` and `currentRefreshType` (the kind of processing), `commitMode` (Transactional or PartialBatch), `status` (Unknown, Completed, Failed, or Disabled), `extendedStatus` (a finer-grained state including NotStarted, InProgress, TimedOut, and Cancelled), `numberOfAttempts`, `objects` (per-table/partition results), `messages` (engine errors/warnings), `refreshAttempts`, `initiatedBy`, and `serviceExceptionJson`. The call returns 200 OK if the refresh has completed or failed, or 202 Accepted if it's still in progress — in both cases the same `DatasetRefreshDetail` shape is returned. A refresh started with PowerBI 111 (`Datasets_RefreshDataset`) that answered with an `x-ms-request-id` header is followed through this operation, with that header's value as `refreshId`, until it answers 200. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single, specific refresh execution on a single dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All.

## Limitations

None stated.
