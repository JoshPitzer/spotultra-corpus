---
plane: PowerBI
spotultra_id: "186"
operation_id: Datasets_GetRefreshExecutionDetailsInGroup
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns detailed diagnostics for one specific, already-identified refresh operation on a dataset that lives in a named group workspace — the refresh named by `refreshId` in the path, not a list of refreshes and not the dataset's recurring schedule.

The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

The level of detail goes beyond a basic history entry: it breaks the refresh down by the individual objects (tables and partitions) that were processed, each with its own status, and includes any engine error or warning messages produced during the run, along with the specific mechanism that started the refresh.

## What it returns or changes

The response is a `DatasetRefreshDetail` object with `startTime`, `endTime` (empty if still running), `type` and `currentRefreshType`, `commitMode` (Transactional or PartialBatch), `status` (Unknown, Completed, Failed, or Disabled), `extendedStatus` (including NotStarted, InProgress, TimedOut, and Cancelled), `numberOfAttempts`, `objects`, `messages`, `refreshAttempts`, `initiatedBy`, and `serviceExceptionJson`. The call returns 200 OK if the refresh has completed or failed, or 202 Accepted if it's still in progress. A refresh started with PowerBI 184 (`Datasets_RefreshDatasetInGroup`) that answered with an `x-ms-request-id` header is followed through this operation, with that header's value as `refreshId`, until it answers 200. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single, specific refresh execution on a single dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace". The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. This call can also be made by a service principal profile.

## Limitations

None stated.
