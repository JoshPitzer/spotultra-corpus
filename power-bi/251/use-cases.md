---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 251 — Imports_GetImport

## 1. Polling a personal in-progress import until it finishes

After posting a .pbix file to My Workspace, an application polls this operation using the returned import ID until `importState` changes from `Publishing` to `Succeeded` or `Failed`.

## 2. Diagnosing a failed personal import

Someone investigating why their own upload to My Workspace failed retrieves that one import by ID and inspects its error code and details to determine the cause.

## 3. Retrieving the dataset created by a known personal import

After a script records the import ID returned when it created content in My Workspace, it later fetches that specific import to read the resulting dataset's ID for use elsewhere.
