---
plane: PowerBI
spotultra_id: "111"
operation_id: Datasets_RefreshDataset
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 111 — Datasets_RefreshDataset

## 1. Getting fresh numbers before a meeting

Someone needs a My-Workspace dataset's numbers current for a meeting starting soon, and its next scheduled refresh isn't for hours. Triggering an immediate refresh brings the data up to date right away.

## 2. Verifying a data-source fix

After correcting a broken data-source connection, the owner triggers a refresh immediately to confirm the fix actually resolved the problem, rather than waiting for the next scheduled run.

## 3. Refreshing only one table after a targeted data change

After updating a single source table, the owner triggers an enhanced refresh with `objects` set to just that table, avoiding the cost of reprocessing the entire dataset.
