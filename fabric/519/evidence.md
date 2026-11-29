---
plane: Fabric
spotultra_id: "519"
operation_id: Items_UpdateNotebookDefinition
capability: notebook/notebook/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 519 — Items_UpdateNotebookDefinition

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "519"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Updating the notebook's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Notebook.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/update-notebook-definition

Overrides the definition for the specified notebook. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition`, with an optional query parameter `updateMetadata`.
`updateMetadata`: when set to `true` and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateNotebookDefinitionRequest`): `definition` (required `NotebookDefinition`, with `format` and `parts`, each part having `path`, `payload`, `payloadType`).
200 response indicates the update completed with no response body. 202 response indicates the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.
