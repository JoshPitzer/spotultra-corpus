---
plane: Fabric
spotultra_id: "519"
operation_id: Items_UpdateNotebookDefinition
capability: notebook/notebook/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 519 — Items_UpdateNotebookDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition — the cells and code — of one specific, already-existing notebook, replacing whatever content the notebook previously held with the definition supplied in the request. The definition is supplied in either `ipynb` or `fabricGitSource` format, using the same `parts` structure (a `path`, a base64-encoded `payload`, and a `payloadType`) as notebook creation.

Optionally, if the supplied definition includes a `.platform` file and the `updateMetadata` query parameter is set to `true`, the notebook's item metadata is also updated from that `.platform` file's contents. Updating the definition does not affect the notebook's sensitivity label.

Because rewriting a notebook's full definition can take time, this operation supports long-running operations: it can return an immediate 200 response, or a 202 response indicating the update is still in progress, which the caller then tracks using the returned operation ID.

## What it returns or changes

On success, the named notebook's content is fully replaced with the supplied definition. A 200 response has no response body; a 202 response means the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.

## Who can call it and at what scope

This operation is scoped to a single notebook, named by `workspaceId` and `notebookId`. The caller must have *read and write* permissions for the notebook. The required delegated scopes are Notebook.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response returns a `Retry-After` header. Documented error conditions include the operation not being supported for the requested item and the supplied definition payload being corrupted.
