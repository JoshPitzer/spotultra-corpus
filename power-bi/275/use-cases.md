---
plane: PowerBI
spotultra_id: "275"
operation_id: Reports_GetReport
capability: reports/reports/get
method: GET
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 275 — Reports_GetReport

## 1. Fetching an embed URL for a personal report

A user wants to embed a report they own directly in their own My Workspace into a personal dashboard tool. Calling this operation with the report's ID returns its `embedUrl`.

## 2. Confirming a personal report's dataset

Before triggering a refresh, a user wants to confirm which dataset a report in their own My Workspace is bound to. This operation returns the report's `datasetId`.

## 3. Verifying a personal report still exists

Before referencing a report in a script, a user wants to confirm that a report they created in My Workspace hasn't been deleted. Calling this operation with the report's ID confirms it's still there and returns its current properties.
