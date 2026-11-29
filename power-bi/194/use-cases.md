---
plane: PowerBI
spotultra_id: "194"
operation_id: Imports_GetImportsInGroup
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 194 — Imports_GetImportsInGroup

## 1. Confirming whether a team's .pbix uploads have finished publishing

An administrator managing a departmental workspace wants to see the status of every import submitted to it recently, to confirm which .pbix uploads have finished publishing and which are still processing. Listing that workspace's imports returns each one's `importState`.

## 2. Finding the dataset created by a recent import into a shared workspace

After uploading a file into a team workspace, someone needs to find the resulting dataset's ID to reference it in a downstream automation. Listing the workspace's imports returns each import's associated `datasets` array, including the new dataset's ID.

## 3. Investigating why an import into a workspace failed

A support engineer troubleshooting a failed content upload into a specific workspace lists that workspace's imports to find the failed entry and inspect its error code and details.
