---
plane: PowerBI
spotultra_id: "189"
operation_id: Datasets_DeleteRowsInGroup
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 189 — Datasets_DeleteRowsInGroup

## 1. Clearing a shared table before a full data reload

An automation job that refreshes a push-dataset table owned by a team workspace with a complete new snapshot each run needs to first clear all existing rows. Calling delete rows with the workspace and dataset IDs empties the target table before the new data is pushed.

## 2. Resetting a team's streaming table without recreating it

A developer testing a push-dataset table in a shared workspace wants to clear accumulated test data while keeping the table's columns and measures exactly as configured for the team. Deleting the table's rows removes only the data.

## 3. Purging stale rows in a workspace-owned rolling dataset

A team running a nightly job that appends each day's rows to a rolling push-dataset table in their departmental workspace wants to purge yesterday's data first to avoid unbounded growth. This operation clears all current rows in that workspace's table immediately before new rows are posted.
