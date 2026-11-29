---
plane: Fabric
spotultra_id: "510"
operation_id: Items_DeleteNotebook
capability: notebook/notebook/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 510 — Items_DeleteNotebook

## Operation

DELETE `/v1/workspaces/{workspaceId}/notebooks/{notebookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific notebook, identified by its `notebookId`, from a specified workspace. By default (or when `hardDelete` is explicitly set to `false`), the notebook is soft-deleted if the item type supports soft deletion, meaning it can potentially be recovered later. When the `hardDelete` query parameter is set to `true`, the notebook is permanently deleted and cannot be recovered.

## What it returns or changes

A successful call removes the named notebook from the workspace (soft- or hard-deleted, per the `hardDelete` setting) and returns a 200 response with no response body. There is no way to undo a hard delete through this operation.

## Who can call it and at what scope

This operation acts on exactly one notebook in one workspace, named by `workspaceId` and `notebookId`. The caller must have *write* permissions for the notebook. The required delegated scopes are Notebook.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response returns a `Retry-After` header. Documented error conditions include the item not being found, the caller lacking a sufficient workspace role, the soft-deletion feature not being available or not being supported for this item type, the tenant admin having disabled the soft-deletion feature, and the target or parent item being in a state that doesn't allow soft deletion.
