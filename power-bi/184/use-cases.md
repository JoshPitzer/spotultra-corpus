---
plane: PowerBI
spotultra_id: "184"
operation_id: Datasets_RefreshDatasetInGroup
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 184 — Datasets_RefreshDatasetInGroup

## 1. Getting a shared dashboard current before a meeting

A workspace dataset feeding a shared dashboard hasn't refreshed since last night, and a meeting is starting soon. Triggering an immediate refresh on the workspace dataset brings the numbers up to date right away.

## 2. Verifying a source-connection fix on a shared dataset

After fixing a broken data-source connection on a dataset published to a team workspace, an admin triggers a refresh immediately to confirm the fix worked, rather than waiting for the next scheduled run.

## 3. Automating on-demand refreshes for a governed workspace

An automated pipeline running under a service principal profile triggers a refresh on a workspace dataset after an upstream data load completes, using an enhanced refresh with `objects` set to only the affected tables.
