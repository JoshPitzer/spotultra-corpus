---
plane: Fabric
spotultra_id: "511"
operation_id: Items_GetNotebook
capability: notebook/notebook/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 511 — Items_GetNotebook

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic properties of one specific notebook, identified by its `notebookId`, within a specified workspace. It is a single-item lookup: given a workspace ID and a notebook ID already known to the caller, it returns that one notebook's metadata. It does not return the notebook's cell content or code — that is a separate, dedicated resource (the notebook's definition).

## What it returns or changes

The response is a `Notebook` object containing the notebook's `id`, `displayName`, `description`, `type` (`Notebook`), `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. This is a read: no tenant state changes as a result of calling it.

## Who can call it and at what scope

This operation is scoped to a single notebook, named by `workspaceId` and `notebookId`; it does not return information about any other item. The caller must have *read* permissions for the notebook. The required delegated scopes are Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response returns a `Retry-After` header. The common error `ItemNotFound` is returned if the requested notebook doesn't exist. No other limits are stated.
