---
plane: Fabric
spotultra_id: "510"
operation_id: Items_DeleteNotebook
capability: notebook/notebook/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 510 — Items_DeleteNotebook

## 1. Cleaning up an obsolete notebook

A team finishes a project and wants to remove the exploratory notebook it no longer needs from the workspace, while keeping the option to recover it if that turns out to be premature. A plain delete call soft-deletes the notebook.

## 2. Permanently purging a notebook for compliance

An organization must permanently remove a notebook that contained data it's no longer allowed to retain, with no possibility of recovery. Calling delete with `hardDelete=true` permanently removes the notebook.

## 3. Tearing down test notebooks after automated testing

A CI pipeline creates throwaway notebooks to validate a deployment and needs to delete each one once the test run finishes, so the workspace doesn't accumulate clutter. Calling delete for each notebook's ID as part of the pipeline's teardown step removes them.
