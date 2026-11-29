---
plane: PowerBI
spotultra_id: "197"
operation_id: Imports_GetImportInGroup
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/imports/{importId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 197 — Imports_GetImportInGroup

## 1. Polling a team workspace's in-progress import until it finishes

After posting a .pbix file to a departmental workspace, an application polls this operation using the returned import ID until `importState` changes from `Publishing` to `Succeeded` or `Failed`.

## 2. Diagnosing a failed import into a specific workspace

A support engineer investigating why an upload to a team workspace failed retrieves that one import by ID and inspects its error code and details to determine the root cause.

## 3. Retrieving the dataset created by a known import in a workspace

After an automation records the import ID returned when it created content in a workspace, it later fetches that specific import to read the resulting dataset's ID for use in downstream reporting.
