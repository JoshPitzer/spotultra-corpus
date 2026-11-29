---
plane: PowerBI
spotultra_id: "248"
operation_id: Imports_GetImports
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 248 — Imports_GetImports

## 1. Confirming whether a personal .pbix upload finished publishing

Someone who just uploaded a .pbix file to their own My Workspace wants to confirm it finished processing rather than still publishing or having failed. Listing My Workspace's imports returns each one's `importState`.

## 2. Finding the dataset created by a recent personal import

After uploading a file to My Workspace, a developer needs the resulting dataset's ID to reference in a script. Listing My Workspace's imports returns each import's `datasets` array with the new dataset's ID.

## 3. Reviewing personal import history before cleaning up

Before deciding which datasets to delete from My Workspace, someone lists all their imports to see which uploads correspond to which datasets and when each was created.
