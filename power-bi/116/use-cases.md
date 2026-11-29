---
plane: PowerBI
spotultra_id: "116"
operation_id: Datasets_DeleteRows
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 116 — Datasets_DeleteRows

## 1. Clearing a table before a full data reload

An automation job that refreshes a push dataset table with a complete new snapshot each run needs to first remove all existing rows so stale data doesn't linger. Calling delete rows on the target table empties it, and the job then pushes the new full data set.

## 2. Resetting a streaming table without recreating it

A developer testing a push-dataset table wants to clear out test data accumulated during development while keeping the table's columns and measures exactly as configured. Deleting the table's rows removes only the data, leaving the schema intact for the next test run.

## 3. Purging stale rows ahead of a scheduled data push

A team running a nightly job that appends the day's new rows to a rolling push-dataset table wants to first purge yesterday's data to avoid unbounded growth. Calling this operation clears all current rows immediately before the day's new rows are posted.
