---
plane: PowerBI
spotultra_id: "110"
operation_id: Datasets_GetRefreshHistory
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 110 — Datasets_GetRefreshHistory

## 1. Diagnosing why a report shows old data

An owner of a My-Workspace dataset notices a report looks stale. Reading the refresh history shows the most recent attempts, their status, and — if one failed — the `serviceExceptionJson` error code that explains why.

## 2. Confirming a manually triggered refresh completed

After starting a refresh through the portal or an API call, the owner checks the history to confirm the entry with `refreshType: OnDemand` or `ViaApi` shows a `Completed` status and an `endTime`.

## 3. Reviewing recent refresh reliability

Before relying on a My-Workspace dataset for a time-sensitive report, the owner pulls the last several history entries with `$top` to see how consistently recent refreshes have succeeded, and whether any needed multiple attempts.
