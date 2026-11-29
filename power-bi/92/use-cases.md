---
plane: PowerBI
spotultra_id: "92"
operation_id: Datasets_DeleteDataset
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 92 — Datasets_DeleteDataset

## 1. Removing a finished test dataset

A developer created a push dataset in My Workspace to test a data-ingestion script and calls this operation to delete it once testing is complete.

## 2. Cleaning up after a one-off personal report

After finishing a personal analysis project, a user deletes the standalone dataset they built for it in My Workspace, since it's not shared with anyone else and no longer needed.

## 3. Automated retirement of stale personal datasets

A housekeeping script periodically lists datasets in My Workspace, identifies ones that haven't been refreshed in months, and deletes each stale one with this operation.
