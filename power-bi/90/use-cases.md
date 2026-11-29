---
plane: PowerBI
spotultra_id: "90"
operation_id: Datasets_GetDatasets
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 90 — Datasets_GetDatasets

## 1. Reviewing personal datasets before cleanup

A user wants to tidy up their My Workspace and needs to see every dataset they've personally created there, separate from anything shared in team workspaces, before deciding what to delete.

## 2. Confirming a push dataset landed in My Workspace

After a script pushes a new dataset to My Workspace, a follow-up check lists the datasets there to confirm the new one appears with the expected name and settings.

## 3. Looking up a dataset ID for a personal automation

A lightweight personal automation only remembers a dataset's name, not its ID. It lists the datasets in My Workspace, matches by `name`, and uses the returned `id` to call the get, update, or delete operation for that dataset.
