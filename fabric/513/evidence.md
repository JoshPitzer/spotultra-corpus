---
plane: Fabric
spotultra_id: "513"
operation_id: Items_GetNotebookDefinition
capability: notebook/notebook/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 513 — Items_GetNotebookDefinition

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "513"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

When you get a notebook's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Notebook.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for a notebook with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/get-notebook-definition

Returns the specified notebook public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition`, with an optional query parameter `format`.
`format`: the format of the notebook public definition; supported formats are `ipynb` and `fabricGitSource`; if no format is provided, `fabricGitSource` is used.
200 response returns a `NotebookDefinitionResponse` containing a `definition` (a `NotebookDefinition` with `format` and `parts`, each part having `path`, `payload`, and `payloadType`). 202 response indicates retrieving the definition is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — operation not supported for the requested item.
This operation only reads and returns the notebook's existing content; nothing in the spec or documentation states that calling it changes the notebook's definition, metadata, or any other tenant state — the write-capable delegated scope requirement (Notebook.ReadWrite.All or Item.ReadWrite.All) reflects the permission the API demands to release full source content, not a mutation performed by the call itself. This operation is therefore treated as a read (`is_write: false`) despite its POST verb.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a read without `format` of a notebook that holds a `raw` cell failed with `IPynbToPyFailure`. With `ipynb` it was read.
