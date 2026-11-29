---
plane: PowerBI
spotultra_id: "113"
operation_id: Datasets_GetRefreshExecutionDetails
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 113 — Datasets_GetRefreshExecutionDetails

## 1. Finding which table caused a refresh failure

A refresh on a My-Workspace dataset failed overall. Reading its execution details by `refreshId` shows the per-object `objects` list, revealing exactly which table or partition failed rather than just that "something" went wrong.

## 2. Reading the engine's error message for a failed refresh

After a refresh fails, the owner reads its execution details to see the `messages` array, which contains the actual engine error or warning text explaining the failure.

## 3. Checking whether a long-running refresh is still going

An owner isn't sure whether a refresh they triggered is still processing or has quietly finished. Reading the execution details by `refreshId` shows the current `extendedStatus` — for example `InProgress`, `Completed`, or `TimedOut`.
