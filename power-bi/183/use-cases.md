---
plane: PowerBI
spotultra_id: "183"
operation_id: Datasets_GetRefreshHistoryInGroup
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 183 — Datasets_GetRefreshHistoryInGroup

## 1. Diagnosing a stale shared report

A user reports that a dashboard fed by a workspace dataset shows old data. Someone with Write permissions on the dataset reads its refresh history to see the most recent attempts, their status, and any `serviceExceptionJson` error code.

## 2. Confirming a workspace refresh completed

After triggering a refresh on a workspace dataset through the portal or an API call, the caller checks the history to confirm the matching entry shows a `Completed` status and an `endTime`.

## 3. Health-checking workspace datasets via automation

An automated process running as a service principal profile pulls the recent refresh history for datasets in a governed workspace, using `$top` to limit the results, to flag any that have recently failed.
