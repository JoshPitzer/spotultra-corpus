---
plane: Fabric
spotultra_id: "513"
operation_id: Items_GetNotebookDefinition
capability: notebook/notebook/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 513 — Items_GetNotebookDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition — the actual cells and code — of one specific, already-identified notebook. Although issued as a POST, this operation only reads and returns existing content; nothing in the spec or documentation states that it changes the notebook's definition, metadata, or any other tenant state. The definition can be returned in either `ipynb` or `fabricGitSource` format, selected with the `format` query parameter (defaulting to `fabricGitSource` if omitted).

Because assembling a notebook's full definition can take time, this operation supports long-running operations: it can return an immediate 200 response with the definition, or a 202 response indicating the retrieval is still in progress, which the caller then tracks using the returned operation ID.

The sensitivity label applied to the notebook is not included as part of the returned definition, and the operation is blocked entirely for a notebook that carries an encrypted sensitivity label.

## What it returns or changes

The response is a `NotebookDefinitionResponse` containing a `definition` object, which holds the `format` used and a `parts` array — each part carrying a `path` (such as a `.py`, `.ipynb`, `.scala`, `.r`, or `.sql` file, plus a `.platform` metadata file), a base64-encoded `payload`, and a `payloadType`. No tenant state changes as a result of calling it.

## Who can call it and at what scope

This operation is scoped to a single notebook, named by `workspaceId` and `notebookId`. The caller must have *read and write* permissions for the notebook. The required delegated scopes are Notebook.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This operation is blocked for a notebook with an encrypted sensitivity label. A 429 response returns a `Retry-After` header. The common error `OperationNotSupportedForItem` can be returned if the operation isn't supported for the requested item.
