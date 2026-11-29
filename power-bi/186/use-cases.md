---
plane: PowerBI
spotultra_id: "186"
operation_id: Datasets_GetRefreshExecutionDetailsInGroup
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

## 1. Finding which table caused a shared dataset's refresh to fail

A refresh on a dataset published to a team workspace failed overall. Reading its execution details by `refreshId` shows the per-object `objects` list, revealing exactly which table or partition failed.

## 2. Reading the engine's error message for a failed workspace refresh

After a workspace dataset's refresh fails, an admin reads its execution details to see the `messages` array, containing the actual engine error or warning text.

## 3. Automating diagnostics for a governed workspace

A monitoring process running under a service principal profile checks a workspace dataset's refresh execution details after each scheduled run, logging the `extendedStatus` and any error messages for later review.
