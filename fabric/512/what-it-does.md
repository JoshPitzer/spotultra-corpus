---
plane: Fabric
spotultra_id: "512"
operation_id: Items_UpdateNotebook
capability: notebook/notebook/update
method: PATCH
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 512 — Items_UpdateNotebook

## Operation

PATCH `/v1/workspaces/{workspaceId}/notebooks/{notebookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic properties of one specific, already-existing notebook, identified by its `notebookId`, within a specified workspace. Per the spec's `UpdateNotebookRequest` schema, the only fields this operation can change are the notebook's `displayName` and its `description`; there is no way to change the notebook's cell content or code through this operation, and no `definition` field is part of its request body.

## What it returns or changes

On success, the notebook's `displayName` and/or `description` are changed to the supplied values in the tenant. The response is the updated `Notebook` object, reflecting the new `displayName` and `description` alongside its `id`, `type`, `workspaceId`, and `sensitivityLabel`.

## Who can call it and at what scope

This operation is scoped to a single notebook, named by `workspaceId` and `notebookId`. The caller must have *read and write* permissions for the notebook. The required delegated scopes are Notebook.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response returns a `Retry-After` header. Documented error conditions include the notebook not being found and the update request being invalid. This operation does not update the notebook's content — only its display name and description.
